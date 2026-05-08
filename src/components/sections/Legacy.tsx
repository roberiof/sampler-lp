import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

const ERAS = [
  { decade: "'90s", label: 'Sampler as Instrument', texture: 'analog', color: '#e63b2e' },
  { decade: "'00s", label: 'DAWs take over', texture: 'hybrid', color: '#f2b544' },
  { decade: "'10s", label: 'Trap & Lo-fi inherit the hiss', texture: 'digital', color: '#7a4fd8' },
  { decade: "'20s", label: 'AI re-learns the break', texture: 'vapor', color: '#dfd7c4' },
]

export default function Legacy() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const bgHue = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0, 20, 60, 180])
  const bg = useTransform(bgHue, (h: number) => `hsl(${h} 20% 5%)`)
  const glitch = useTransform(scrollYProgress, [0, 0.5, 1], [0, 4, 0])

  return (
    <motion.section id="legacy" ref={ref} className="legacy" style={{ background: bg }}>
      <div className="section__inner legacy__inner">
        <span className="mono-label mono-label--blood">§ 07 · Legacy</span>
        <h2 className="legacy__title">
          The machine stopped shipping.
          <br />
          <em className="serif-italic">Its ghost</em> did not.
        </h2>
        <p className="legacy__sub">
          Trap bounces on its quantization. Lo-fi sells its dust by the pound. Modern DAWs ship
          presets named after the <em className="serif-italic">flaws</em> they were built to avoid.
          Every producer born after 2005 is running a simulation of somebody's broken 12-bit box.
        </p>

        <div className="legacy__timeline">
          {ERAS.map((e, i) => (
            <LegacyEra
              key={e.decade}
              {...e}
              index={i}
              total={ERAS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <motion.blockquote className="legacy__quote" style={{ x: glitch }}>
          <span className="legacy__quote-glitch" aria-hidden="true">
            The future of music is, has always been, secondhand.
          </span>
          <span>
            The future of music is, has always been, <em className="serif-italic">secondhand.</em>
          </span>
        </motion.blockquote>

        <div className="legacy__outro">
          <span className="mono-label">END · SIDE A</span>
          <span className="mono-label mono-label--tape">FLIP TAPE TO CONTINUE</span>
        </div>
      </div>
    </motion.section>
  )
}

interface LegacyEraProps {
  decade: string
  label: string
  texture: string
  color: string
  index: number
  total: number
  progress: MotionValue<number>
}

function LegacyEra({ decade, label, texture, color, index, total, progress }: LegacyEraProps) {
  const start = index / total
  const end = (index + 1) / total
  const opacity = useTransform(progress, [start, start + 0.1, end - 0.1, end], [0.4, 1, 1, 0.6])

  return (
    <motion.div className="era" style={{ opacity, ['--era-accent' as string]: color }}>
      <div className="era__top">
        <span className="mono-label" style={{ color }}>
          0{index + 1}
        </span>
        <span className="mono-label">{texture.toUpperCase()}</span>
      </div>
      <div className="era__decade">{decade}</div>
      <div className="era__label">{label}</div>
      <div className="era__viz">
        {texture === 'analog' && <AnalogViz />}
        {texture === 'hybrid' && <HybridViz />}
        {texture === 'digital' && <DigitalViz />}
        {texture === 'vapor' && <VaporViz />}
      </div>
    </motion.div>
  )
}

function AnalogViz() {
  return (
    <div className="viz viz-analog">
      {Array.from({ length: 30 }).map((_, i) => {
        const h = 20 + Math.abs(Math.sin(i * 0.8)) * 80
        return <span key={i} style={{ height: `${h}%` }} />
      })}
    </div>
  )
}

function HybridViz() {
  return (
    <div className="viz viz-hybrid">
      {Array.from({ length: 30 }).map((_, i) => {
        const h = 20 + Math.abs(Math.sin(i * 0.6)) * 80
        return <span key={i} style={{ height: `${h}%` }} />
      })}
    </div>
  )
}

function DigitalViz() {
  return (
    <div className="viz viz-digital">
      {Array.from({ length: 30 }).map((_, i) => {
        const h = 20 + Math.abs(Math.sin(i * 0.45)) * 80
        return <span key={i} style={{ height: `${Math.round(h / 10) * 10}%` }} />
      })}
    </div>
  )
}

function VaporViz() {
  return (
    <div className="viz viz-vapor">
      {Array.from({ length: 60 }).map((_, i) => {
        const h = 20 + Math.abs(Math.sin(i * 0.4 + Math.cos(i * 0.18))) * 80
        return <span key={i} style={{ height: `${h}%` }} />
      })}
    </div>
  )
}
