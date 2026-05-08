import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const PRODUCERS = [
  {
    name: 'DJ Premier',
    alias: 'Primo',
    era: 'Brooklyn · 1989—',
    signature: 'Chop-and-Scratch',
    quote: 'Let the dust do the work.',
    tagline: 'The man who taught turntables to write poetry.',
    color: '#e63b2e',
  },
  {
    name: 'J Dilla',
    alias: 'Jay Dee',
    era: 'Detroit · 1994—2006',
    signature: 'Drunk-Swing Drums',
    quote: 'Quantize off. Forever.',
    tagline: 'Rebuilt time itself, sixteenth by crooked sixteenth.',
    color: '#f2b544',
  },
  {
    name: 'Pete Rock',
    alias: 'The Chocolate Boy Wonder',
    era: 'Mount Vernon · 1990—',
    signature: 'Horn Loops · SP-1200',
    quote: 'Samples hum when you love them right.',
    tagline: 'Weaved jazz fragments into elegies for the unnamed.',
    color: '#7a4fd8',
  },
  {
    name: 'RZA',
    alias: 'The Abbott',
    era: 'Staten Island · 1991—',
    signature: 'Soul-Film-Grain',
    quote: 'A sampler is a mood ring.',
    tagline: 'Turned kung-fu static into scripture.',
    color: '#4f8a6b',
  },
  {
    name: 'Dr. Dre',
    alias: 'The Chronic',
    era: 'Compton · 1988—',
    signature: 'Live-Replay Funk',
    quote: 'Replay the sample. Then beat it cleaner.',
    tagline: 'Made the West Coast sound like sunshine under pressure.',
    color: '#d9872a',
  },
  {
    name: 'Madlib',
    alias: 'The Loop Digga',
    era: 'Oxnard · 1993—',
    signature: 'Crate-Dug Abstract',
    quote: "Everything is a loop if you're patient.",
    tagline: 'Alchemist with thrift-store vinyl and a boombox.',
    color: '#dfd7c4',
  },
]

export default function Producers() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="producers" className="section producers">
      <div className="side-index">
        <span>§ 06 / 07</span>
        <div className="side-index__track">
          <span>HANDS ON</span>
          <span>6 PROFILES</span>
        </div>
      </div>
      <div className="section__inner">
        <header className="producers__head">
          <span className="mono-label mono-label--blood">§ 06 · The Hands</span>
          <h2 className="producers__title">
            Machines don't make beats.
            <br />
            <em className="serif-italic">People</em> do.
          </h2>
          <p className="producers__intro">
            Six pairs of hands, one box each, an entire decade rewritten. Hover a card — listen for
            the fingerprint.
          </p>
        </header>

        <div className="producers__grid">
          {PRODUCERS.map((p, i) => (
            <ProducerCard
              key={p.name}
              {...p}
              index={i}
              onHover={() => setHovered(p.name)}
              onLeave={() => setHovered(null)}
              isHovered={hovered === p.name}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

interface ProducerCardProps {
  name: string
  alias: string
  era: string
  signature: string
  quote: string
  tagline: string
  color: string
  index: number
  onHover: () => void
  onLeave: () => void
  isHovered: boolean
}

function ProducerCard({
  name,
  alias,
  era,
  signature,
  quote,
  tagline,
  color,
  index,
  onHover,
  onLeave,
}: ProducerCardProps) {
  const ref = useRef<HTMLElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({ x: (py - 0.5) * -12, y: (px - 0.5) * 12 })
  }

  const reset = () => {
    setTilt({ x: 0, y: 0 })
    onLeave()
  }

  return (
    <motion.article
      ref={ref}
      className="p-card"
      style={
        {
          '--accent': color,
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        } as React.CSSProperties
      }
      onMouseEnter={onHover}
      onMouseLeave={reset}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.2, 0.65, 0.2, 1] }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="p-card__top">
        <span className="mono-label" style={{ color }}>
          {String(index + 1).padStart(2, '0')} / 06
        </span>
        <span className="mono-label">{era}</span>
      </div>
      <div className="p-card__portrait">
        <div className="portrait-mono" style={{ background: color }}>
          <span className="portrait-initials">
            {name
              .split(' ')
              .map(n => n[0])
              .join('')}
          </span>
        </div>
        <div className="portrait-ribbon">
          <span className="mono-label">{signature}</span>
        </div>
      </div>
      <div className="p-card__body">
        <span className="mono-label p-card__alias">aka {alias}</span>
        <h3 className="p-card__name">{name}</h3>
        <p className="p-card__quote serif-italic">"{quote}"</p>
      </div>
      <p className="p-card__foot">
        <p className="p-card__tag">{tagline}</p>
      </p>
    </motion.article>
  )
}
