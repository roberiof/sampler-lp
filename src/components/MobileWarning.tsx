import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useMediaQuery } from '../hooks/useMediaQuery'

const STORAGE_KEY = 'sp1200-mobile-dismissed'

export default function MobileWarning() {
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [dismissed, setDismissed] = useState(
    () => typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY) === '1',
  )

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, '1')
    setDismissed(true)
  }

  return (
    <AnimatePresence>
      {isMobile && !dismissed && (
        <motion.div
          className="mobile-warn-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.div
            className="mobile-warn"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* chrome bar */}
            <div className="mobile-warn__chrome">
              <div className="mobile-warn__rivets">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="mobile-warn__chrome-row">
                <span className="mobile-warn__dot" />
                <span className="mono-label mono-label--blood">SYS / DISPLAY</span>
              </div>
              <span className="mono-label" style={{ color: 'rgba(159,208,106,0.6)' }}>
                ERR_320
              </span>
            </div>

            {/* screen body */}
            <div className="mobile-warn__screen">
              <div className="mobile-warn__screen-scanlines" aria-hidden="true" />
              <p className="mono-label mono-label--tape" style={{ marginBottom: 10 }}>
                WARNING
              </p>
              <h2 className="mobile-warn__title">
                DESKTOP
                <br />
                <em>EXPERIENCE</em>
                <br />
                SUPERIOR
              </h2>
              <div className="rule rule--blood" style={{ margin: '18px 0' }} />
              <p className="mobile-warn__body">
                This editorial was built for a wide canvas — frame-sequenced video, horizontal
                scroll carousels, and layered parallax that need room to breathe.{' '}
                <em>You can still scroll through.</em>
              </p>
              <p className="mono-label" style={{ marginTop: 14, letterSpacing: '0.2em' }}>
                REC. RESOLUTION ≥ 1280px
              </p>
            </div>

            {/* footer */}
            <div className="mobile-warn__foot">
              <button className="chip mobile-warn__close" onClick={dismiss}>
                <span className="badge-dot" />
                CONTINUE ON MOBILE
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
