import { useEffect, useRef, useState, type RefObject } from 'react'
import { useMotionValue, type MotionValue } from 'framer-motion'
import { useLenis } from '../context/LenisContext'

const MOBILE_QUERY = '(max-width: 900px)'

interface Options {
  scrollDistance?: number
  startLocked?: boolean
  onProgress?: (p: number) => void
  /** Disable scroll hijack on viewports ≤900px. Default: false. */
  disableOnMobile?: boolean
  /** Multiplier applied to touch deltas on mobile. Default: 2.5. */
  touchMultiplier?: number
}

/**
 * Scroll hijack for a 100vh section.
 * When user reaches section top (or on mount if startLocked), Lenis stops,
 * wheel/touch deltas accumulate into a 0→1 progress MotionValue.
 * At 1, Lenis resumes. Scrolling back up to the section re-locks and rewinds.
 */
export function useSectionHijack(
  ref: RefObject<HTMLElement | null>,
  {
    scrollDistance = 3500,
    startLocked = false,
    onProgress,
    disableOnMobile = false,
    touchMultiplier = 2.5,
  }: Options = {},
): MotionValue<number> {
  const lenis = useLenis()
  const progress = useMotionValue(0)
  const targetRef = useRef(0)
  const currentRef = useRef(0)
  const lockedRef = useRef(false)
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches,
  )

  useEffect(() => {
    if (!disableOnMobile) return
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = () => setIsMobileViewport(mq.matches)
    setIsMobileViewport(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [disableOnMobile])

  const hijackEnabled = !disableOnMobile || !isMobileViewport

  useEffect(() => {
    let raf = 0
    const tick = () => {
      const cur = currentRef.current
      const tar = targetRef.current
      const next = cur + (tar - cur) * 0.12
      currentRef.current = next
      progress.set(next)
      onProgress?.(next)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [progress, onProgress])

  useEffect(() => {
    if (!lenis) return
    if (!hijackEnabled) {
      // Reset progress so motion-driven UIs render their initial state.
      targetRef.current = 0
      currentRef.current = 0
      progress.set(0)
      return
    }
    const el = ref.current
    if (!el) return

    const setTarget = (delta: number) => {
      targetRef.current = Math.max(0, Math.min(1, targetRef.current + delta / scrollDistance))
    }

    const lockAtTop = () => {
      if (lockedRef.current) return
      lockedRef.current = true
      lenis.stop()
      window.scrollTo(0, el.offsetTop)
    }

    const unlock = () => {
      if (!lockedRef.current) return
      lockedRef.current = false
      lenis.start()
    }

    if (startLocked) {
      window.scrollTo(0, el.offsetTop)
      lenis.stop()
      lockedRef.current = true
    }

    const nearSectionTop = (delta: number) => {
      const top = el.offsetTop
      const y = window.scrollY
      const isDown = delta > 0
      const isUp = delta < 0
      // Entering from above
      if (isDown && targetRef.current < 1 && y + delta >= top && y <= top + 30) return true
      // Entering from below (user scrolled past section and coming back up)
      if (isUp && targetRef.current > 0 && y <= top + 30 && y >= top - 5) return true
      return false
    }

    const handleWheel = (e: WheelEvent) => {
      if (lockedRef.current) {
        e.preventDefault()
        e.stopImmediatePropagation()
        setTarget(e.deltaY)
        if (targetRef.current >= 0.999) {
          targetRef.current = 1
          unlock()
        } else if (targetRef.current <= 0) {
          targetRef.current = 0
          unlock()
        }
        return
      }
      if (nearSectionTop(e.deltaY)) {
        e.preventDefault()
        e.stopImmediatePropagation()
        lockAtTop()
        setTarget(e.deltaY)
      }
    }

    let touchY = 0
    const handleTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY
    }
    const handleTouchMove = (e: TouchEvent) => {
      const cur = e.touches[0].clientY
      const delta = (touchY - cur) * touchMultiplier
      touchY = cur

      if (lockedRef.current) {
        e.preventDefault()
        setTarget(delta)
        if (targetRef.current >= 0.999) {
          targetRef.current = 1
          unlock()
        } else if (targetRef.current <= 0) {
          targetRef.current = 0
          unlock()
        }
        return
      }
      if (nearSectionTop(delta)) {
        e.preventDefault()
        lockAtTop()
        setTarget(delta)
      }
    }

    const handleKey = (e: KeyboardEvent) => {
      if (!lockedRef.current) return
      const map: Record<string, number> = {
        ArrowDown: 80,
        ArrowUp: -80,
        PageDown: 400,
        PageUp: -400,
        Space: 80,
        End: scrollDistance,
        Home: -scrollDistance,
      }
      const d = map[e.code]
      if (d !== undefined) {
        e.preventDefault()
        setTarget(d)
        if (targetRef.current >= 0.999) {
          targetRef.current = 1
          unlock()
        } else if (targetRef.current <= 0) {
          targetRef.current = 0
          unlock()
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false, capture: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false, capture: true })
    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('wheel', handleWheel, { capture: true })
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove, { capture: true })
      window.removeEventListener('keydown', handleKey)
      if (lockedRef.current) lenis.start()
    }
  }, [lenis, ref, scrollDistance, touchMultiplier, startLocked, hijackEnabled, progress])

  return progress
}
