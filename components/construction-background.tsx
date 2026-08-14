'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * A group that fades, slides and gently grows into view as scroll progress
 * passes through [start, end]. Each construction phase is revealed this way.
 */
function Reveal({
  progress,
  start,
  end,
  fromY = 40,
  fromScale = 1,
  origin = '720px 720px',
  children,
}: {
  progress: MotionValue<number>
  start: number
  end: number
  fromY?: number
  fromScale?: number
  origin?: string
  children: ReactNode
}) {
  const mid = start + (end - start) * 0.6
  const opacity = useTransform(progress, [start, mid], [0, 1])
  const y = useTransform(progress, [start, end], [fromY, 0])
  const scale = useTransform(progress, [start, end], [fromScale, 1])
  return (
    <motion.g
      style={{ opacity, y, scale, transformBox: 'fill-box', transformOrigin: origin }}
    >
      {children}
    </motion.g>
  )
}

const FLOORS = 6
const GROUND_Y = 720
const FLOOR_H = 78
const BUILD_X = 545
const BUILD_W = 350
const COLS = [560, 662, 764, 866]

const VIDEO_SRC = '/construction-progress.mp4'

export function ConstructionBackground() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()

  // Buttery-smooth scrub. Softer spring = the scene eases into each phase
  // instead of snapping, which reads far more premium on a phone flick.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 28,
    mass: 0.55,
  })
  // Respect reduced-motion: pin to the finished tower, no scrubbing.
  const finished = useMotionValue(1)
  const p = reduce ? finished : smooth

  // The video tracks the raw scroll 1:1 (no easing) so it follows the finger
  // or wheel with zero lag. The seek queue in the scrub loop already throttles
  // currentTime updates, so there is no jitter risk. Reduced-motion stays
  // pinned to the finished frame.
  const videoP = reduce ? finished : scrollYProgress

  // --- Scroll-driven construction video -----------------------------------
  // The video is paused; scrolling scrubs currentTime along the smooth
  // progress value, so the building rises as you scroll down and reverses
  // when you scroll back up. No React state is touched per frame.
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoState, setVideoState] = useState<'loading' | 'ready' | 'error'>('loading')
  const revealedRef = useRef(false)

  const handleVideoReady = useCallback(() => {
    // Only act the first time. canplay/loadedmetadata can re-fire after each
    // seek (readyState drops then climbs), and resetting currentTime to 0 on
    // every one of those would snap the construction back to the start.
    if (revealedRef.current) return
    const video = videoRef.current
    if (!video) return
    revealedRef.current = true
    video.pause()
    setVideoState('ready')
  }, [])

  const handleVideoError = useCallback(() => setVideoState('error'), [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let raf = 0
    let reversing = false
    let releaseTimer: ReturnType<typeof setTimeout> | undefined

    // Chrome rejects negative playbackRate, so the video can only move forward
    // by real playback (true 60Hz frame output) and backward by serialized
    // seeks aimed straight at the target.
    const DEADBAND = 0.02 // hold zone while the target is essentially reached
    const REVERSE_BAND = 0.08 // past this gap we start stepping backward

    const finishReverse = () => {
      reversing = false
      if (releaseTimer) clearTimeout(releaseTimer)
      releaseTimer = undefined
      video.removeEventListener('seeked', finishReverse)
    }

    // The rAF loop pauses when the tab is hidden, but a paused-driven video
    // that was mid-play would keep running; freeze it so it never drifts.
    const onVisibility = () => {
      if (document.hidden && !video.paused) video.pause()
    }
    document.addEventListener('visibilitychange', onVisibility)

    const tick = () => {
      // Wait until metadata is available before seeking. Readiness is also
      // detected here (not only via onLoadedMetadata) so the video appears
      // even if that event is missed during hydration.
      const duration = video.duration
      if (duration > 0 && Number.isFinite(duration)) {
        if (!revealedRef.current && video.readyState >= 1) {
          revealedRef.current = true
          video.pause()
          video.playbackRate = 1
          // Reduced motion is pinned to the finished frame immediately.
          if (reduce) video.currentTime = duration
          setVideoState('ready')
        }
        const target = Math.min(Math.max(videoP.get(), 0), 1) * duration
        const delta = target - video.currentTime

        if (delta > DEADBAND) {
          // Scrolling down: play toward the target at a rate matched to how
          // far ahead it is. Real playback renders every display frame (60Hz),
          // which paused seeking can never match. A proportional controller
          // eases the rate up and back down so it settles exactly on target.
          if (reversing) finishReverse()
          video.playbackRate = Math.min(4, Math.max(0.2, delta * 8))
          if (video.paused) video.play().catch(() => {})
        } else if (delta < -REVERSE_BAND) {
          // Scrolling up: negative playback is unsupported, so pause and seek
          // straight to the newest target — one seek at a time, released by
          // seeked or a 100ms floor.
          video.playbackRate = 1
          if (!video.paused) video.pause()
          if (!reversing) {
            reversing = true
            video.currentTime = target
            video.addEventListener('seeked', finishReverse, { once: true })
            releaseTimer = setTimeout(finishReverse, 100)
          }
        } else {
          // At the target: hold the frame, snapping any tiny drift. The
          // asymmetric band (0.02/-0.05) stops the play/step boundary from
          // chattering back and forth.
          if (reversing) finishReverse()
          video.playbackRate = 1
          if (!video.paused) video.pause()
          if (Math.abs(delta) > 0.005) video.currentTime = target
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVisibility)
      if (releaseTimer) clearTimeout(releaseTimer)
      video.removeEventListener('seeked', finishReverse)
      if (!video.paused) video.pause()
    }
  }, [videoP, reduce])

  // Sky warms and brightens as the build completes
  const skyTop = useTransform(
    p,
    [0, 0.5, 1],
    ['oklch(0.9 0.05 235)', 'oklch(0.92 0.05 230)', 'oklch(0.95 0.05 225)'],
  )
  const skyBottom = useTransform(
    p,
    [0, 0.5, 1],
    ['oklch(0.97 0.02 92)', 'oklch(0.97 0.03 85)', 'oklch(0.98 0.04 82)'],
  )
  const skyBg = useTransform(
    [skyTop, skyBottom] as MotionValue<string>[],
    ([t, b]: string[]) => `linear-gradient(to bottom, ${t} 0%, ${b} 68%)`,
  )

  // Parallax clouds + rising sun
  const cloud1X = useTransform(p, [0, 1], [0, 260])
  const cloud2X = useTransform(p, [0, 1], [0, -220])
  const sunY = useTransform(p, [0, 1], [120, 66])
  const sunScale = useTransform(p, [0, 1], [1, 1.18])
  const sunGlow = useTransform(p, [0, 1], [0.45, 0.7])

  // The whole building drifts up ever so slightly for a parallax sense of depth
  const buildingY = useTransform(p, [0, 1], [24, 0])

  // Crane hook lowers loads, then the crane swings clear as the tower tops out
  const craneOpacity = useTransform(p, [0.16, 0.28, 0.84, 0.95], [0, 1, 1, 0])
  const hookY = useTransform(p, [0.28, 0.8], [40, 320])
  const craneRotate = useTransform(p, [0.2, 0.9], [-5, 8])

  // Lit windows glow at the end
  const windowsOpacity = useTransform(p, [0.8, 1], [0, 1])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ background: skyBg }} />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.86 0.06 230)" stopOpacity="0.9" />
            <stop offset="45%" stopColor="oklch(0.93 0.03 210)" stopOpacity="0.75" />
            <stop offset="100%" stopColor="oklch(0.8 0.07 240)" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="concreteGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.9 0.01 250)" />
            <stop offset="100%" stopColor="oklch(0.8 0.015 250)" />
          </linearGradient>
          <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.83 0.05 120)" />
            <stop offset="100%" stopColor="oklch(0.74 0.05 110)" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="oklch(0.95 0.09 90)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.95 0.09 90)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sun with soft glow */}
        <motion.circle
          cx={1180}
          r={150}
          fill="url(#sunGlow)"
          style={{ y: sunY, opacity: sunGlow }}
        />
        <motion.circle
          cx={1180}
          r={90}
          fill="oklch(0.93 0.09 90)"
          style={{ y: sunY, scale: sunScale, opacity: sunGlow, transformBox: 'fill-box', transformOrigin: 'center' }}
        />

        {/* Distant hills */}
        <path
          d="M0 640 Q 260 560 520 610 T 1040 590 T 1440 620 L1440 900 L0 900 Z"
          fill="oklch(0.9 0.04 150)"
          opacity={0.5}
        />
        <path
          d="M0 690 Q 360 620 760 670 T 1440 660 L1440 900 L0 900 Z"
          fill="oklch(0.86 0.05 150)"
          opacity={0.6}
        />

        {/* Clouds */}
        <motion.g style={{ x: cloud1X }} opacity={0.85}>
          <ellipse cx={280} cy={150} rx={90} ry={30} fill="oklch(0.99 0.005 240)" />
          <ellipse cx={350} cy={135} rx={70} ry={26} fill="oklch(0.99 0.005 240)" />
        </motion.g>
        <motion.g style={{ x: cloud2X }} opacity={0.7}>
          <ellipse cx={980} cy={220} rx={110} ry={32} fill="oklch(0.99 0.005 240)" />
          <ellipse cx={1070} cy={205} rx={75} ry={24} fill="oklch(0.99 0.005 240)" />
        </motion.g>

        {/* Ground — the empty construction site */}
        <rect x={0} y={GROUND_Y} width={1440} height={900 - GROUND_Y} fill="url(#groundGrad)" />
        <line
          x1={0}
          y1={GROUND_Y}
          x2={1440}
          y2={GROUND_Y}
          stroke="oklch(0.6 0.05 110)"
          strokeWidth={2}
          opacity={0.4}
        />

        {/* Everything that gets built drifts up together for depth */}
        <motion.g style={{ y: buildingY }}>
          {/* Phase 1 — Foundation / excavation */}
          <Reveal progress={p} start={0.12} end={0.26} fromY={16} fromScale={0.94} origin="720px 720px">
            <rect
              x={BUILD_X - 26}
              y={GROUND_Y - 8}
              width={BUILD_W + 52}
              height={46}
              fill="oklch(0.7 0.02 250)"
            />
            <rect
              x={BUILD_X - 14}
              y={GROUND_Y - 20}
              width={BUILD_W + 28}
              height={22}
              fill="url(#concreteGrad)"
            />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={i}
                x1={BUILD_X + 30 + i * 58}
                y1={GROUND_Y - 20}
                x2={BUILD_X + 30 + i * 58}
                y2={GROUND_Y - 44}
                stroke="oklch(0.6 0.08 60)"
                strokeWidth={3}
              />
            ))}
          </Reveal>

          {/* Phase 2 — Structural columns growing up from the slab */}
          {COLS.map((x, i) => {
            const start = 0.28 + i * 0.02
            const end = start + 0.12
            return (
              <Reveal
                key={i}
                progress={p}
                start={start}
                end={end}
                fromY={0}
                fromScale={0.02}
                origin={`${x + 10}px ${GROUND_Y}px`}
              >
                <rect
                  x={x}
                  y={GROUND_Y - FLOORS * FLOOR_H}
                  width={20}
                  height={FLOORS * FLOOR_H}
                  fill="url(#concreteGrad)"
                  rx={2}
                />
              </Reveal>
            )
          })}

          {/* Phase 3 — Floor slabs stacking bottom to top */}
          {Array.from({ length: FLOORS }).map((_, i) => {
            const start = 0.44 + i * 0.03
            const end = start + 0.06
            const y = GROUND_Y - (i + 1) * FLOOR_H
            return (
              <Reveal
                key={i}
                progress={p}
                start={start}
                end={end}
                fromY={26}
                fromScale={0.9}
                origin={`720px ${y}px`}
              >
                <rect
                  x={BUILD_X - 6}
                  y={y}
                  width={BUILD_W + 12}
                  height={12}
                  fill="url(#concreteGrad)"
                  rx={2}
                />
              </Reveal>
            )
          })}

          {/* Phase 4 — Glass facade / exterior */}
          <Reveal progress={p} start={0.64} end={0.82} fromY={0} fromScale={0.96} origin="720px 720px">
            <rect
              x={BUILD_X}
              y={GROUND_Y - FLOORS * FLOOR_H}
              width={BUILD_W}
              height={FLOORS * FLOOR_H}
              fill="url(#glassGrad)"
              rx={4}
            />
            {Array.from({ length: 5 }).map((_, c) => (
              <line
                key={`v${c}`}
                x1={BUILD_X + ((c + 1) * BUILD_W) / 6}
                y1={GROUND_Y - FLOORS * FLOOR_H}
                x2={BUILD_X + ((c + 1) * BUILD_W) / 6}
                y2={GROUND_Y}
                stroke="oklch(0.98 0.005 240)"
                strokeWidth={2}
                opacity={0.7}
              />
            ))}
            {Array.from({ length: FLOORS }).map((_, r) => (
              <line
                key={`h${r}`}
                x1={BUILD_X}
                y1={GROUND_Y - (r + 1) * FLOOR_H}
                x2={BUILD_X + BUILD_W}
                y2={GROUND_Y - (r + 1) * FLOOR_H}
                stroke="oklch(0.98 0.005 240)"
                strokeWidth={2}
                opacity={0.6}
              />
            ))}
          </Reveal>

          {/* Phase 5 — Completed: lit windows, crown, entrance */}
          <motion.g style={{ opacity: windowsOpacity }}>
            {Array.from({ length: FLOORS }).map((_, r) =>
              Array.from({ length: 6 }).map((_, c) => {
                const warm = (r + c) % 3 === 0
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={BUILD_X + 10 + c * ((BUILD_W - 20) / 6)}
                    y={GROUND_Y - (r + 1) * FLOOR_H + 12}
                    width={(BUILD_W - 20) / 6 - 10}
                    height={FLOOR_H - 26}
                    fill={warm ? 'oklch(0.9 0.09 85)' : 'oklch(0.86 0.06 230)'}
                    opacity={0.7}
                    rx={1}
                  />
                )
              }),
            )}
            <rect
              x={BUILD_X + 60}
              y={GROUND_Y - FLOORS * FLOOR_H - 26}
              width={BUILD_W - 120}
              height={26}
              fill="url(#concreteGrad)"
              rx={3}
            />
            <rect
              x={720 - 6}
              y={GROUND_Y - FLOORS * FLOOR_H - 74}
              width={12}
              height={50}
              fill="oklch(0.75 0.02 250)"
            />
            <rect
              x={720 - 36}
              y={GROUND_Y - 54}
              width={72}
              height={54}
              fill="oklch(0.55 0.08 240)"
              rx={2}
            />
          </motion.g>

          {/* Landscaping appears last */}
          <Reveal progress={p} start={0.88} end={0.99} fromY={24} fromScale={0.6} origin="720px 700px">
            {[490, 940, 430, 990].map((x, i) => (
              <g key={i}>
                <rect x={x - 3} y={GROUND_Y - 26} width={6} height={26} fill="oklch(0.5 0.06 70)" />
                <circle cx={x} cy={GROUND_Y - 34} r={20} fill="oklch(0.7 0.08 150)" />
              </g>
            ))}
          </Reveal>
        </motion.g>

        {/* Tower crane */}
        <motion.g style={{ opacity: craneOpacity }}>
          <motion.g style={{ rotate: craneRotate, transformBox: 'fill-box', transformOrigin: '980px 720px' }}>
            <rect x={974} y={150} width={12} height={GROUND_Y - 150} fill="oklch(0.72 0.1 60)" />
            <rect x={560} y={150} width={560} height={10} fill="oklch(0.72 0.1 60)" />
            <rect x={1040} y={150} width={90} height={10} fill="oklch(0.72 0.1 60)" />
            <polygon points="980,110 940,150 1020,150" fill="oklch(0.72 0.1 60)" />
            <motion.g style={{ y: hookY }}>
              <line x1={700} y1={160} x2={700} y2={200} stroke="oklch(0.4 0.02 250)" strokeWidth={2} />
              <rect x={686} y={200} width={28} height={20} fill="oklch(0.68 0.1 60)" rx={2} />
            </motion.g>
          </motion.g>
        </motion.g>
      </svg>

      {/* Cinematic construction video. Paused and scrub-driven by scroll —
          the SVG scene above stays as the poster/fallback while it loads. */}
      <video
        ref={videoRef}
        className={cn(
          'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
          videoState === 'ready' ? 'opacity-100' : 'opacity-0',
        )}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onLoadedMetadata={handleVideoReady}
        onCanPlay={handleVideoReady}
        onError={handleVideoError}
      />

      {/* Soft readability veil so page copy stays legible over the scene.
          Stronger on small screens where text sits directly over the art. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/25 to-background/60 md:from-background/40 md:via-background/10 md:to-background/50" />
    </div>
  )
}
