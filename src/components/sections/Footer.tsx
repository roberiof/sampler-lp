export default function Footer() {
  const handleBackTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="foot">
      <div className="foot__inner">
        <div className="foot__row">
          <div className="foot__brand">
            <span className="foot__mark">◉</span>
            <span className="foot__title">SP-1200 — FIELD MANUAL</span>
          </div>
          <div className="foot__cols">
            <div>
              <span className="mono-label mono-label--blood">Credits</span>
              <p>Typography — Big Shoulders Stencil · IBM Plex Mono · Instrument Serif</p>
              <p>Motion — Framer Motion · Lenis · Vite</p>
              <p>Written as homage, not as product.</p>
            </div>
            <div>
              <span className="mono-label mono-label--tape">Sources</span>
              <p>
                Field notes, liner notes, interviews, 12" B-sides, and every dented crate within
                twenty miles of Brooklyn.
              </p>
            </div>
            <div>
              <span className="mono-label">Ritual</span>
              <p>
                Scroll carefully. Hit refresh to rewind. Do not ask the machine what a sample is.
                The machine doesn&apos;t answer questions. It answers fingers.
              </p>
            </div>
          </div>
        </div>
        <div className="foot__bottom">
          <span className="mono-label">© 1989—∞ · Pressed for posterity</span>
          <span className="mono-label">Side A · 42:06 · Dolby B</span>
          <button className="mono-label mono-label--blood" onClick={handleBackTop}>
            BACK TO TOP ↑
          </button>
        </div>
        <div className="foot__stencil" aria-hidden="true">
          SAMPLE · CHOP · SEQUENCE · REPEAT
        </div>
      </div>
    </footer>
  )
}
