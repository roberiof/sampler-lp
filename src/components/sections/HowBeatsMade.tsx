import { useRef, useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { useSectionHijack } from '../../hooks/useSectionHijack'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import SamplerDevice from '../SamplerDevice'

const STEPS = [
  {
    num: '01',
    verb: 'Dig',
    title: 'Crate Digging',
    body: "Goodwill basement. Broken spines. Old price tags. You're not buying songs - you're buying raw material: a break, a chord, four bars to flip.",
    hint: 'Source material located',
    screen: 'DIG / CRATE SCAN',
    padsLit: [0],
    knobAngles: [0, 0, 0, 0],
  },
  {
    num: '02',
    verb: 'Sample',
    title: 'Capture the Loop',
    body: 'Needle drop. Hit REC. Ten seconds into 12-bit RAM. The hiss stays in the take - not a bug, the fingerprint.',
    hint: 'Loop captured · 10.07s @ 26.04kHz',
    screen: 'REC / 26 kHz · 12 BIT',
    padsLit: [0, 1, 2],
    knobAngles: [90, 45, 0, 0],
  },
  {
    num: '03',
    verb: 'Chop',
    title: 'Slice the Sample',
    body: 'Map 8 slices across the pads. Banks A–D give you 32 sounds. Kick on one, snare on four, wild horn on seven. The loop was a sentence - now you rewrite its grammar.',
    hint: 'Slices mapped to 8 pads · 4 banks',
    screen: 'CHOP / 8 PADS · 4 BANKS',
    padsLit: [0, 3, 5, 6],
    knobAngles: [90, 120, 60, 30],
  },
  {
    num: '04',
    verb: 'Sequence',
    title: 'Arrange the Rhythm',
    body: "Finger-drum it live. Quantize, or don't. The flaws are the signature. At 2AM, one happy accident becomes the record.",
    hint: 'Pattern · 4 bars · 16 steps',
    screen: 'SEQ / 4 BARS · 16 STEP',
    padsLit: [0, 2, 4, 5, 6, 7],
    knobAngles: [135, 180, 90, 150],
  },
]

export default function HowBeatsMade() {
  const wrapRef = useRef<HTMLElement>(null)
  const isMobile = useMediaQuery('(max-width: 900px)')
  const [active, setActive] = useState(0)
  const progress = useSectionHijack(wrapRef, {
    scrollDistance: STEPS.length * 800,
    disableOnMobile: true,
    onProgress: v => {
      const idx = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)))
      setActive(idx)
    },
  })

  const barWidth = useTransform(progress, [0, 1], ['0%', '100%'])
  const step = isMobile ? STEPS[STEPS.length - 1] : STEPS[active]

  return (
    <section id="process" ref={wrapRef} className="process-wrap">
      <div className="process-sticky">
        <header className="process-head">
          <span className="mono-label mono-label--blood">§ 04 · The Assembly Line</span>
          <h2 className="process-head__title">
            Build a beat with us —<br />
            <em className="serif-italic">one pad at a time.</em>
          </h2>
        </header>

        <div className="process-grid">
          <div className="process-track">
            {STEPS.map((s, i) => (
              <article
                key={s.num}
                className={`step-row ${isMobile || active === i ? 'is-active' : ''}`}
              >
                <div className="step-row__num">{s.num}</div>
                <div className="step-row__body">
                  <div className="step-row__verb">{s.verb}</div>
                  <div className="step-row__title">{s.title}</div>
                  <div className="step-row__desc">{s.body}</div>
                  <div className="step-row__hint">● {s.hint}</div>
                </div>
              </article>
            ))}
          </div>
          <SamplerDevice variant="display">
            <SamplerDevice.Chrome
              left={<span className="mono-label mono-label--blood">SP · STEP {step.num}</span>}
              right={<span className="mono-label">{step.verb.toUpperCase()}</span>}
            />
            <SamplerDevice.Screen>
              <div className="smplr-dev__screen-head">
                <span>▸ {step.screen}</span>
                <span className="smplr-dev__blink">●</span>
              </div>
              <SamplerDevice.Wave seed={active + 1} />
              <div className="smplr-dev__screen-meta">
                <span>{step.hint}</span>
              </div>
            </SamplerDevice.Screen>
            <SamplerDevice.Knobs angles={step.knobAngles} />
            <SamplerDevice.Pads count={8} cols={4} rows={2} lit={step.padsLit} showNumbers />
          </SamplerDevice>
        </div>
        {!isMobile && (
          <div className="process-hud">
            <span className="mono-label mono-label--tape">LIVE ASSEMBLY</span>
            <div className="process-hud__bar">
              <motion.span style={{ width: barWidth }} />
            </div>
            <span className="mono-label">
              STEP {active + 1} / {STEPS.length}
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
