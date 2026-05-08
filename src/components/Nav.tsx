import { useEffect, useState } from 'react'

const LINKS = [
  { id: 'hero', label: '01 · Ignition' },
  { id: 'sampler', label: '02 · The Device' },
  { id: 'sound', label: '03 · Sound' },
  { id: 'process', label: '04 · Process' },
  { id: 'inside', label: '05 · Internals' },
  { id: 'producers', label: '06 · Hands' },
  { id: 'legacy', label: '07 · Legacy' },
]

// Not Used in the Current Version, but keeping for future use when we add the Nav back in.
export default function Nav() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      const t = d.toLocaleTimeString('en-US', { hour12: false })
      setTime(`${t} NYC`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="nav">
      <div className="nav__row">
        <a href="#hero" className="nav__brand">
          <span className="nav__brand-mark">◉</span>
          <span className="nav__brand-text">
            SP<span className="nav__brand-slash">-</span>1200
          </span>
          <span className="nav__brand-sub">FIELD MANUAL · SIDE A</span>
        </a>
        <nav className="nav__links hide-mobile">
          {LINKS.map(l => (
            <a key={l.id} href={`#${l.id}`}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__meta">
          <span className="badge-dot" />
          <span>REC · {time}</span>
        </div>
      </div>
    </header>
  )
}
