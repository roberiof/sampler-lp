import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useTransform } from 'framer-motion'
import { useSectionHijack } from '../../hooks/useSectionHijack'

const TOTAL_FRAMES = 91
const FRAME_W = 1280
const FRAME_H = 714

const lineEnter = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Hero() {
  const wrapRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const currentFrameIdxRef = useRef(0)
  const [ready, setReady] = useState(false)
  const [frameLabel, setFrameLabel] = useState('000/100')

  const drawFrame = useCallback((idx: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const img = framesRef.current[idx]
    if (!img?.complete) return
    const cw = canvas.width
    const ch = canvas.height
    if (!cw || !ch) return
    const scale = Math.max(cw / FRAME_W, ch / FRAME_H)
    const w = FRAME_W * scale
    const h = FRAME_H * scale
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
  }, [])

  useEffect(() => {
    const frames: HTMLImageElement[] = new Array(TOTAL_FRAMES)
    let loaded = 0
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = `/frames/frame_${String(i + 1).padStart(4, '0')}.jpg`
      img.onload = () => {
        loaded++
        if (loaded === TOTAL_FRAMES) {
          framesRef.current = frames
          setReady(true)
          drawFrame(0)
        }
      }
      frames[i] = img
    }
  }, [drawFrame])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const sync = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      drawFrame(currentFrameIdxRef.current)
    }
    sync()
    const ro = new ResizeObserver(sync)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [drawFrame])

  const onProgress = useCallback(
    (p: number) => {
      const idx = Math.round(p * (TOTAL_FRAMES - 1))
      currentFrameIdxRef.current = idx
      drawFrame(idx)
      setFrameLabel(
        `${Math.round(p * 100)
          .toString()
          .padStart(3, '0')}/100`,
      )
    },
    [drawFrame],
  )

  const progress = useSectionHijack(wrapRef, {
    scrollDistance: 3500,
    startLocked: true,
    onProgress,
  })

  const stage1 = useTransform(progress, [0, 0.18], [1, 0])
  const stage1y = useTransform(progress, [0, 0.18], [0, -40])
  const stage2 = useTransform(progress, [0.22, 0.42, 0.55, 0.7], [0, 1, 1, 0])
  const stage3 = useTransform(progress, [0.7, 0.92], [0, 1])
  const videoFilter = useTransform(
    progress,
    [0, 0.4, 1],
    [
      'contrast(1.05) saturate(0.85) brightness(0.75)',
      'contrast(1.1) saturate(1) brightness(0.85)',
      'contrast(1.15) saturate(1.05) brightness(0.9)',
    ],
  )

  return (
    <section id="hero" ref={wrapRef} className="hero-wrap">
      <div className="hero-sticky">
        <motion.div className="hero-video" style={{ filter: videoFilter }}>
          <canvas ref={canvasRef} />
          <div className="hero-video__vignette" />
          <div className="hero-video__halftone" />
        </motion.div>

        <div className="hero-grid" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="hero-crosshair hero-crosshair--tl" aria-hidden="true">
          <span className="mono-label mono-label--blood">REC · 12 BIT</span>
          <span className="mono-label">LIVE PREVIEW</span>
        </div>
        <div className="hero-crosshair hero-crosshair--tr" aria-hidden="true">
          <span className="mono-label mono-label--tape">A/B</span>
          <span className="mono-label">FRAME {frameLabel}</span>
        </div>
        <div className="hero-crosshair hero-crosshair--bl" aria-hidden="true">
          <span className="mono-label">SIDE A · 1988—1999</span>
          <span className="mono-label mono-label--blood">THE MACHINE</span>
        </div>
        <div className="hero-crosshair hero-crosshair--br" aria-hidden="true">
          <span className="mono-label">LAT 40.7128° N</span>
          <span className="mono-label">LON 74.0060° W</span>
        </div>

        <div className="hero-progress" aria-hidden="true">
          <motion.div className="hero-progress__fill" style={{ scaleX: progress }} />
        </div>

        <motion.div
          className="hero-stage hero-stage--1"
          style={{ opacity: stage1, y: stage1y }}
          initial="hidden"
          animate="show"
        >
          <motion.div className="hero-kicker" custom={0} variants={lineEnter}>
            <span className="kicker-line" />
            <span className="mono-label mono-label--blood">Chapter Zero · Dust &amp; Circuits</span>
          </motion.div>
          <h1 className="hero-title">
            <motion.span className="hero-title__line" custom={1} variants={lineEnter}>
              Before
            </motion.span>
            <motion.span
              className="hero-title__line hero-title__line--offset"
              custom={2}
              variants={lineEnter}
            >
              <em className="serif-italic">beats</em>
              <span className="hero-title__ellipsis">…</span>
            </motion.span>
            <motion.span
              className="hero-title__line hero-title__line--big"
              custom={3}
              variants={lineEnter}
            >
              There were
            </motion.span>
            <motion.span
              className="hero-title__line hero-title__line--stroked"
              custom={4}
              variants={lineEnter}
            >
              Machines.
            </motion.span>
          </h1>
          <motion.p className="hero-sub" custom={5} variants={lineEnter}>
            An interactive field guide to the <em className="serif-italic">box</em> that taught a
            borough how to hear itself — and in doing so, rewrote the century.
          </motion.p>
          <motion.div className="hero-scroll-hint" custom={6} variants={lineEnter}>
            <span className="mono-label">SCROLL TO DECONSTRUCT</span>
            <svg width="12" height="40" viewBox="0 0 12 40" fill="none">
              <path d="M6 0V36M6 36L1 30M6 36L11 30" stroke="currentColor" strokeWidth="1" />
            </svg>
          </motion.div>
        </motion.div>

        <motion.div className="hero-stage hero-stage--2" style={{ opacity: stage2 }}>
          <div className="hero-quote">
            <span className="mono-label mono-label--tape">TRANSMISSION · 01</span>
            <p className="serif-italic">
              "A kid with a pause button and a twelve-bit box of dust — that&apos;s how the South
              Bronx rewrote gravity."
            </p>
            <span className="mono-label">— Field Note 4A / 1993</span>
          </div>
        </motion.div>

        <motion.div className="hero-stage hero-stage--3" style={{ opacity: stage3 }}>
          <div className="hero-complete">
            <span className="mono-label mono-label--blood">DECONSTRUCTION COMPLETE</span>
            <div className="hero-complete__title">
              <h2>
                Hip Hop,
                <br />
                <span className="serif-italic">deconstructed.</span>
              </h2>
            </div>
            <p className="mono-label">Keep scrolling — we&apos;ll show you the parts.</p>
          </div>
        </motion.div>

        {!ready && (
          <div className="hero-loading">
            <span className="mono-label">LOADING REEL ·</span>
            <span className="hero-loading__bar">
              <span />
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
