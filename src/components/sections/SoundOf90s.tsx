import { useRef } from 'react'
import { motion, useTransform, MotionValue } from 'framer-motion'
import { useSectionHijack } from '../../hooks/useSectionHijack'

const STYLES = [
  {
    tag: 'EAST COAST',
    name: 'Boom Bap',
    bpm: '86—92',
    year: '1991',
    hue: '#c9322b',
    bg: '#1a0c0a',
    ink: '#f4e9d4',
    tagline: 'Drums dirty, snares cracked.',
    desc: 'Dusty drum breaks, SP-1200 grit, jazz loops that hit like a door slamming. The texture of concrete after rain.',
    track: 'Pete Rock · "T.R.O.Y."',
  },
  {
    tag: 'UPTOWN',
    name: 'Jazz Rap',
    bpm: '90—100',
    year: '1993',
    hue: '#e89b1a',
    bg: '#1a1408',
    ink: '#f6ecd4',
    tagline: 'Smoke in the console.',
    desc: 'Upright bass. Rhodes. Horn stabs stolen from Blue Note vinyl. A Tuesday afternoon with something to prove.',
    track: 'A Tribe Called Quest · "Excursions"',
  },
  {
    tag: 'WEST COAST',
    name: 'G-Funk',
    bpm: '92—98',
    year: '1992',
    hue: '#7a4fd8',
    bg: '#10081a',
    ink: '#efe6f8',
    tagline: 'Synths that squint.',
    desc: 'Talkboxes, whining Moog leads, Parliament reimagined at lowrider speed. Sun-bleached and slow-burning.',
    track: 'Dr. Dre · "Nuthin\' But A G Thang"',
  },
  {
    tag: 'SOUTH / DOWN',
    name: 'Memphis Tape',
    bpm: '70—80',
    year: '1995',
    hue: '#4f8a6b',
    bg: '#091410',
    ink: '#dff0e4',
    tagline: 'Hiss as instrument.',
    desc: 'Cassette saturation, pitched-down hooks, slow menace. The sound of a boombox dying in a hot parking lot.',
    track: 'DJ Screw · chopped-and-screwed reels',
  },
  {
    tag: 'UNDERGROUND',
    name: 'Abstract',
    bpm: '80—95',
    year: '1997',
    hue: '#dfd7c4',
    bg: '#0c0b0a',
    ink: '#ebe2d0',
    tagline: 'Unlearning on purpose.',
    desc: 'Tape hiss, broken meter, crate-dug skronk. A sampler in the hands of someone who reads footnotes.',
    track: 'Madlib · Beat Konducta loops',
  },
]

const TITLE_END = 0.18
const CARDS_START = TITLE_END

interface TickProps {
  indicator: MotionValue<number>
  index: number
  hue: string
}

function Tick({ indicator, index, hue }: TickProps) {
  const opacity = useTransform(indicator, (v: number) => (Math.round(v) === index ? 1 : 0.35))
  return <motion.span className="sound-tick" style={{ opacity, background: hue }} />
}

export default function SoundOf90s() {
  const wrapRef = useRef<HTMLElement>(null)
  // Budget: 900px for title, then 800px per style card
  const progress = useSectionHijack(wrapRef, {
    scrollDistance: 900 + STYLES.length * 800,
  })

  const titleOpacity = useTransform(progress, [0, TITLE_END * 0.7, TITLE_END], [1, 1, 0])
  const titleY = useTransform(progress, [0, TITLE_END], [0, -80])
  const titleScale = useTransform(progress, [0, TITLE_END], [1, 0.92])

  const cardsOpacity = useTransform(progress, [TITLE_END * 0.7, TITLE_END], [0, 1])
  const x = useTransform(
    progress,
    [CARDS_START, 1],
    ['0%', `-${((STYLES.length - 1) / STYLES.length) * 100}%`],
  )
  const indicator = useTransform(progress, [CARDS_START, 1], [0, STYLES.length - 1])
  const hudOpacity = useTransform(progress, [TITLE_END * 0.7, TITLE_END], [0, 1])

  return (
    <section id="sound" ref={wrapRef} className="sound-wrap">
      <div className="sound-sticky">
        <motion.div
          className="sound-intro"
          style={{ opacity: titleOpacity, y: titleY, scale: titleScale }}
        >
          <span className="mono-label mono-label--blood">§ 03 · The Five Dialects</span>
          <h2 className="sound-intro__title">
            Five regions, <em className="serif-italic">one machine</em>,
            <br />
            five ways to break a snare.
          </h2>
          <p className="sound-intro__hint mono-label">Scroll — the dialects begin to speak.</p>
        </motion.div>

        <motion.div className="sound-cards-wrap" style={{ opacity: cardsOpacity }}>
          <motion.div className="sound-track" style={{ x, width: `${STYLES.length * 100}%` }}>
            {STYLES.map((s, i) => (
              <article
                key={s.name}
                className="sound-card"
                style={
                  {
                    '--card-bg': s.bg,
                    '--card-ink': s.ink,
                    '--card-hue': s.hue,
                    width: `${100 / STYLES.length}%`,
                  } as React.CSSProperties
                }
              >
                <div className="sound-card__grid">
                  <div className="sound-card__meta">
                    <span className="mono-label" style={{ color: 'var(--card-ink)' }}>
                      0{i + 1} / 0{STYLES.length}
                    </span>
                    <span className="mono-label" style={{ color: s.hue }}>
                      {s.tag}
                    </span>
                  </div>
                  <div className="sound-card__title-block">
                    <span className="sound-card__year">{s.year}</span>
                    <h3 className="sound-card__name">{s.name}</h3>
                    <p className="sound-card__tagline serif-italic">{s.tagline}</p>
                  </div>
                  <div className="sound-card__disc" aria-hidden="true">
                    <div className="disc">
                      <div className="disc__label" style={{ background: s.hue }}>
                        <span className="mono-label" style={{ color: s.bg }}>
                          {s.tag}
                        </span>
                        <span className="disc__rpm">33⅓</span>
                      </div>
                    </div>
                  </div>
                  <div className="sound-card__body">
                    <p>{s.desc}</p>
                  </div>
                  <div className="sound-card__foot">
                    <div>
                      <span className="mono-label" style={{ color: s.hue }}>
                        BPM
                      </span>
                      <span className="sound-card__big">{s.bpm}</span>
                    </div>
                    <div>
                      <span className="mono-label" style={{ color: s.hue }}>
                        REFERENCE TRACK
                      </span>
                      <span className="sound-card__track">{s.track}</span>
                    </div>
                  </div>
                  <div className="sound-card__waveform" aria-hidden="true">
                    {Array.from({ length: 60 }).map((_, j) => {
                      const h = 15 + Math.abs(Math.sin((i + 1) * (j * 0.6))) * 85
                      return <span key={j} style={{ height: `${h}%`, background: s.hue }} />
                    })}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="sound-hud" style={{ opacity: hudOpacity }}>
          <span className="mono-label">DRAG / SCROLL</span>
          <div className="sound-hud__ticks">
            {STYLES.map((s, i) => (
              <Tick key={s.name} indicator={indicator} index={i} hue={s.hue} />
            ))}
          </div>
          <span className="mono-label">5 STYLES</span>
        </motion.div>
      </div>
    </section>
  )
}
