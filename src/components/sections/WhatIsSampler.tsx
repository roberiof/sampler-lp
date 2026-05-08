import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SamplerDevice from '../SamplerDevice'

const HOTSPOTS = {
  pads: {
    title: 'Pads · Velocity Sensitive',
    body: 'Eight rubber squares. Banks A–D multiply them into 32 sounds. Finger pressure = dynamics; finger timing = groove. The feel-good error of a human hand is the whole point.',
    tag: 'INPUT',
  },
  screen: {
    title: 'Display · 2×40 LED',
    body: 'No waveform. No mouse. Just numbers, pages, and cryptic two-letter commands. You listened with your hands and read with your ears.',
    tag: 'DISPLAY',
  },
  knobs: {
    title: 'Pitch · Tune · Filter',
    body: 'A few turns of a knob could drop a horn stab an octave, warp a Rhodes into a bassline, or smear a drum break into dust. Limited controls forced invention.',
    tag: 'SHAPING',
  },
  disk: {
    title: 'Floppy Disk · 800 KB',
    body: "Your whole session — drums, samples, sequences — had to fit here. Scarcity was the producer. What didn't fit didn't make the beat.",
    tag: 'STORAGE',
  },
} as const

type HotspotKey = keyof typeof HOTSPOTS

export default function WhatIsSampler() {
  const [active, setActive] = useState<HotspotKey>('pads')
  const info = HOTSPOTS[active]

  return (
    <section id="sampler" className="section sampler">
      <div className="side-index">
        <span>§ 02 / 07</span>
        <div className="side-index__track">
          <span>FIELD MANUAL</span>
          <span>PG. 014</span>
        </div>
      </div>

      <div className="section__inner sampler__inner">
        <header className="sampler__header">
          <span className="mono-label mono-label--blood">Interlude · what you're looking at</span>
          <h2 className="sampler__title">
            A <em className="serif-italic">sampler</em> is a memory
            <br />
            that speaks in <span className="sampler__title-stroked">rhythm.</span>
          </h2>
          <p className="sampler__intro">
            Capture a fragment of recorded sound. Stretch it, chop it, tune it, re-trigger it in
            loops impossible for any human to play. The sampler doesn't write music — it
            <em className="serif-italic"> reassembles</em> it.
          </p>
        </header>

        <div className="sampler__body">
          <SamplerDevice variant="interactive" role="img" ariaLabel="Interactive sampler">
            <SamplerDevice.Chrome
              left={
                <span className="mono-label mono-label--blood">SAMPLING PERCUSSION SYSTEM</span>
              }
              right={<span className="mono-label">MODEL · SP-1200 / SN 0420</span>}
            />
            <SamplerDevice.Screen
              active={active === 'screen'}
              onClick={() => setActive('screen')}
              ariaLabel="Screen hotspot"
            >
              <SamplerDevice.Lines>
                <span>SEQ:01 BEAT.90</span>
                <span>BAR 002 / 004</span>
                <span>BPM 089.60</span>
                <span>◼ REC ▶ PLY</span>
              </SamplerDevice.Lines>
            </SamplerDevice.Screen>
            <SamplerDevice.Knobs
              angles={[-45, 15, 70, -20]}
              active={active === 'knobs'}
              onClick={() => setActive('knobs')}
              ariaLabel="Knobs hotspot"
            />
            <SamplerDevice.Pads
              count={16}
              cols={4}
              rows={4}
              lit={[3, 6, 10]}
              active={active === 'pads'}
              onClick={() => setActive('pads')}
              ariaLabel="Pads hotspot"
            />
            <SamplerDevice.Disk
              label={'FLOPPY · 3.5"'}
              active={active === 'disk'}
              onClick={() => setActive('disk')}
              ariaLabel="Disk hotspot"
            />
            <SamplerDevice.Rivets />
          </SamplerDevice>

          <aside className="sampler__detail">
            <div className="detail__nav">
              {(Object.entries(HOTSPOTS) as [HotspotKey, (typeof HOTSPOTS)[HotspotKey]][]).map(
                ([k, v]) => (
                  <button
                    key={k}
                    className={`detail__nav-item ${active === k ? 'is-active' : ''}`}
                    onClick={() => setActive(k)}
                  >
                    <span className="mono-label">{v.tag}</span>
                    <span className="detail__nav-title">{v.title.split(' · ')[0]}</span>
                  </button>
                ),
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="detail__card"
              >
                <span className="mono-label mono-label--tape">{info.tag}</span>
                <h3 className="detail__title">{info.title}</h3>
                <p className="detail__body">{info.body}</p>
              </motion.div>
            </AnimatePresence>

            <div className="detail__rule">
              <span className="rule rule--blood" />
              <span className="mono-label">click components to explore</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
