import type { ReactNode, MouseEventHandler } from 'react'

type Variant = 'interactive' | 'display'

interface RootProps {
  variant?: Variant
  className?: string
  role?: string
  ariaLabel?: string
  children: ReactNode
}

interface ChromeProps {
  left: ReactNode
  right?: ReactNode
}

interface InteractiveProps {
  active?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
  ariaLabel?: string
}

interface ScreenProps extends InteractiveProps {
  children: ReactNode
}

interface KnobsProps extends InteractiveProps {
  angles: number[]
}

interface PadsProps extends InteractiveProps {
  count: number
  cols?: number
  rows?: number
  lit?: number[]
  showNumbers?: boolean
}

interface DiskProps extends InteractiveProps {
  label: string
}

interface LinesProps {
  children: ReactNode
}

interface WaveProps {
  seed: number
  bars?: number
}

function classes(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(' ')
}

function Root({ variant = 'display', className, role, ariaLabel, children }: RootProps) {
  return (
    <div
      className={classes('smplr-dev', `smplr-dev--${variant}`, className)}
      role={role}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  )
}

function Chrome({ left, right }: ChromeProps) {
  return (
    <div className="smplr-dev__chrome">
      {left}
      {right}
    </div>
  )
}

function Hotspot() {
  return <span className="smplr-dev__hotspot" aria-hidden="true" />
}

function Screen({ active, onClick, ariaLabel, children }: ScreenProps) {
  const className = classes('smplr-dev__screen', active && 'is-active')
  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick} aria-label={ariaLabel}>
        {children}
        <Hotspot />
      </button>
    )
  }
  return <div className={className}>{children}</div>
}

function Knobs({ angles, active, onClick, ariaLabel }: KnobsProps) {
  const className = classes('smplr-dev__knobs', active && 'is-active')
  const inner = (
    <>
      {angles.map((deg, i) => (
        <span className="smplr-dev__knob" key={i}>
          <i style={{ transform: `rotate(${deg}deg)` }} />
        </span>
      ))}
      {onClick && <Hotspot />}
    </>
  )
  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick} aria-label={ariaLabel}>
        {inner}
      </button>
    )
  }
  return <div className={className}>{inner}</div>
}

function Pads({
  count,
  cols = 4,
  rows,
  lit = [],
  showNumbers = false,
  active,
  onClick,
  ariaLabel,
}: PadsProps) {
  const resolvedRows = rows ?? Math.ceil(count / cols)
  const className = classes('smplr-dev__pads', active && 'is-active')
  const style = {
    gridTemplateColumns: `repeat(${cols}, 1fr)`,
    gridTemplateRows: `repeat(${resolvedRows}, 1fr)`,
  }
  const inner = (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={classes('smplr-dev__pad', lit.includes(i) && 'is-lit')}>
          {showNumbers && (
            <span className="smplr-dev__pad-num">{(i + 1).toString().padStart(2, '0')}</span>
          )}
        </span>
      ))}
      {onClick && <Hotspot />}
    </>
  )
  if (onClick) {
    return (
      <button
        type="button"
        className={className}
        style={style}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {inner}
      </button>
    )
  }
  return (
    <div className={className} style={style}>
      {inner}
    </div>
  )
}

function Disk({ label, active, onClick, ariaLabel }: DiskProps) {
  const className = classes('smplr-dev__disk', active && 'is-active')
  const inner = (
    <>
      <span className="smplr-dev__disk-slot" />
      <span className="smplr-dev__disk-label">{label}</span>
      {onClick && <Hotspot />}
    </>
  )
  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick} aria-label={ariaLabel}>
        {inner}
      </button>
    )
  }
  return <div className={className}>{inner}</div>
}

function Rivets() {
  return (
    <div className="smplr-dev__rivets" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  )
}

function Lines({ children }: LinesProps) {
  return <div className="smplr-dev__screen-lines">{children}</div>
}

function Wave({ seed, bars = 32 }: WaveProps) {
  return (
    <div className="smplr-dev__screen-wave" aria-hidden="true">
      {Array.from({ length: bars }).map((_, j) => {
        const h = 20 + Math.abs(Math.sin(seed * (j * 0.5))) * 80
        return <span key={j} style={{ height: `${h}%` }} />
      })}
    </div>
  )
}

const SamplerDevice = Object.assign(Root, {
  Chrome,
  Screen,
  Knobs,
  Pads,
  Disk,
  Rivets,
  Lines,
  Wave,
})

export default SamplerDevice
