import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { useSectionHijack } from '../../hooks/useSectionHijack'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const LAYERS = [
  {
    key: 'shell',
    label: 'Top Shell · Steel Chassis',
    spec: 'Mass 4.5kg · 483×305×89mm',
    detail:
      'The case absorbed vibration so drums never triggered themselves. Utility dressed as furniture.',
  },
  {
    key: 'pcb',
    label: 'Motherboard · Motorola 6809 CPU',
    spec: '2 MHz · 8-bit logic',
    detail:
      'Slow enough that the scheduler introduced its own groove. Engineers called it latency. Producers called it swing.',
  },
  {
    key: 'converter',
    label: 'A/D Converter · 12-bit',
    spec: '26.04 kHz · companded',
    detail:
      'This is where fidelity got lost — and character got born. Every sample went in clean and came out as the 90s.',
  },
  {
    key: 'memory',
    label: 'Sample Memory · 256 KB DRAM',
    spec: '≈10.07 seconds across 4 banks',
    detail:
      'Less than one verse of a song. Scarcity as discipline. Every second had to earn its place in the pattern.',
  },
]

export default function InsideMachine() {
  const wrapRef = useRef<HTMLElement>(null)
  const isMobile = useMediaQuery('(max-width: 900px)')
  const progress = useSectionHijack(wrapRef, { scrollDistance: 2800, disableOnMobile: true })

  const shellY = useTransform(progress, [0, 1], [0, -240])
  const pcbY = useTransform(progress, [0, 1], [0, -80])
  const convY = useTransform(progress, [0, 1], [0, 80])
  const memY = useTransform(progress, [0, 1], [0, 240])
  const textOpacity = useTransform(progress, [0.3, 0.55], [0, 1])
  const rot = useTransform(progress, [0, 1], [0, -8])
  const perspective = useTransform(progress, [0, 0.5, 1], [0, 24, 38])
  const transform = useTransform(
    [rot, perspective],
    ([r, p]: number[]) => `perspective(1200px) rotateX(${p}deg) rotateZ(${r}deg)`,
  )

  const explodedStyle = isMobile ? undefined : { transform }
  const shellStyle = isMobile ? undefined : { y: shellY }
  const pcbStyle = isMobile ? undefined : { y: pcbY }
  const convStyle = isMobile ? undefined : { y: convY }
  const memStyle = isMobile ? undefined : { y: memY }
  const metaOpacity = isMobile ? { opacity: 1 } : { opacity: textOpacity }

  return (
    <section id="inside" ref={wrapRef} className="inside-wrap">
      <div className="inside-sticky">
        <header className="inside-head">
          <span className="mono-label mono-label--blood">§ 05 · Internals</span>
          <h2 className="inside-head__title">
            Limitations <em className="serif-italic">aren&apos;t bugs.</em>
            <br />
            They&apos;re the sound.
          </h2>
          <p className="inside-head__sub">
            Pull the box apart. What made the machine <em className="serif-italic">sound like</em>{' '}
            the machine wasn&apos;t in the specs — it was in everything the specs couldn&apos;t
            hold.
          </p>
        </header>

        <div className="inside-body">
          {!isMobile && (
            <motion.div className="exploded" style={explodedStyle}>
              <motion.div className="layer layer--shell" style={shellStyle}>
                <motion.span className="layer__num" style={metaOpacity}>
                  I.
                </motion.span>
                <div className="layer__visual">
                  <div className="shell" />
                </div>
                <motion.div className="layer__meta" style={metaOpacity}>
                  <span className="mono-label mono-label--tape">Layer 01 · Chassis</span>
                  <strong>Top Shell</strong>
                </motion.div>
              </motion.div>

              <motion.div className="layer layer--pcb" style={pcbStyle}>
                <motion.span className="layer__num" style={metaOpacity}>
                  II.
                </motion.span>
                <div className="layer__visual">
                  <div className="pcb">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <span key={i} className="trace" />
                    ))}
                    <span className="pcb-chip pcb-chip--cpu">MC6809</span>
                    <span className="pcb-chip pcb-chip--rom">ROM</span>
                    <span className="pcb-chip pcb-chip--small" />
                    <span className="pcb-chip pcb-chip--small" />
                  </div>
                </div>
                <motion.div className="layer__meta" style={metaOpacity}>
                  <span className="mono-label mono-label--tape">Layer 02 · Logic</span>
                  <strong>Motherboard</strong>
                </motion.div>
              </motion.div>

              <motion.div className="layer layer--converter" style={convStyle}>
                <motion.span className="layer__num" style={metaOpacity}>
                  III.
                </motion.span>
                <div className="layer__visual">
                  <div className="converter">
                    <span className="wire" />
                    <span className="wire wire--2" />
                    <span className="wire wire--3" />
                    <div className="adc">A/D · 12 BIT</div>
                  </div>
                </div>
                <motion.div className="layer__meta" style={metaOpacity}>
                  <span className="mono-label mono-label--tape">Layer 03 · Analog → Digital</span>
                  <strong>Converter</strong>
                </motion.div>
              </motion.div>

              <motion.div className="layer layer--memory" style={memStyle}>
                <motion.span className="layer__num" style={metaOpacity}>
                  IV.
                </motion.span>
                <div className="layer__visual">
                  <div className="memory">
                    <span>RAM</span>
                    <span>256KB</span>
                  </div>
                </div>
                <motion.div className="layer__meta" style={metaOpacity}>
                  <span className="mono-label mono-label--tape">Layer 04 · Memory</span>
                  <strong>10.07 Seconds</strong>
                </motion.div>
              </motion.div>
            </motion.div>
          )}

          <aside className="inside-legend">
            {LAYERS.map((l, i) => (
              <div key={l.key} className="legend__row">
                <span className="mono-label">0{i + 1}</span>
                <div>
                  <strong>{l.label}</strong>
                  <span className="mono-label">{l.spec}</span>
                  <p>{l.detail}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  )
}
