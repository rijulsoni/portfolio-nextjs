"use client"

/**
 * Motion effects borrowed from well-known animated developer portfolios:
 *  - CursorSpotlight  — cursor-following glow (Brittany Chiang) + card border glow (Linear-style)
 *  - ScrollProgress   — reading-progress bar at the top of the page
 *  - ScrambleText     — "decoding" text reveal (hacker/terminal portfolios)
 *  - Magnetic         — elements pulled toward the cursor (Dennis Snellenberg)
 *  - SmoothScroll     — eased, inertia scrolling via Lenis (Dennis Snellenberg)
 *  - Preloader        — multilingual greeting curtain with a curved exit (Dennis Snellenberg)
 *  - VelocityMarquee  — oversized text strip driven by scroll speed (Dennis Snellenberg)
 * Every effect turns itself off for prefers-reduced-motion and touch screens.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useTransform,
  useVelocity,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'

function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    setFine(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setFine(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return fine
}

export function CursorSpotlight() {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const background = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, hsl(var(--primary) / 0.07), transparent 80%)`

  useEffect(() => {
    if (reduce || !fine) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        // Feed the pointer position to every card so its border can glow toward it.
        document.querySelectorAll<HTMLElement>('.code-card').forEach((card) => {
          const r = card.getBoundingClientRect()
          card.style.setProperty('--mx', `${e.clientX - r.left}px`)
          card.style.setProperty('--my', `${e.clientY - r.top}px`)
        })
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [reduce, fine, x, y])

  if (reduce || !fine) return null
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{ background }}
    />
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-primary via-accent to-primary"
      style={{ scaleX }}
    />
  )
}

const GLYPHS = '!<>-_\\/[]{}=+*^?#$%&01'

export function ScrambleText({
  text,
  delay = 0,
  duration = 900,
  className,
}: {
  text: string
  delay?: number
  duration?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  // Render the real text first so the server HTML and first paint are correct.
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (reduce) return
    let raf = 0
    let start = 0
    const run = (t: number) => {
      if (!start) start = t
      const progress = Math.min(1, (t - start - delay) / duration)
      if (progress < 0) {
        setOut(text.replace(/\S/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      } else {
        const revealed = Math.floor(progress * text.length)
        setOut(
          text
            .split('')
            .map((ch, i) =>
              i < revealed || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            )
            .join('')
        )
      }
      if (progress < 1) raf = requestAnimationFrame(run)
      else setOut(text)
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [text, delay, duration, reduce])

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  )
}

export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.2 })
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.2 })
  const active = !reduce && fine

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!active || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

/** Scroll to a selector or to the top, through Lenis when it is running. */
export function scrollToTarget(target: string | number, offset = -80) {
  const lenis = window.__lenis
  if (lenis) {
    lenis.scrollTo(target as string | number, { offset, duration: 1.2 })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }
  const el = document.querySelector(target)
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export function SmoothScroll() {
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -80 } })
    window.__lenis = lenis
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      delete window.__lenis
    }
  }, [reduce])
  return null
}

const GREETINGS = ['Hello', 'नमस्ते', 'Bonjour', 'Hola', 'Ciao', 'Olá', 'こんにちは', 'Hallo', 'Hello']
const SEEN_KEY = 'preloader-seen'

export function Preloader() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(true)
  const [skipped, setSkipped] = useState(false)
  const [index, setIndex] = useState(0)
  const [size, setSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    // Show once per browser session; skip entirely for reduced motion.
    if (reduce || sessionStorage.getItem(SEEN_KEY)) {
      setSkipped(true)
      setVisible(false)
      return
    }
    setSize({ w: window.innerWidth, h: window.innerHeight })
    document.documentElement.style.overflow = 'hidden'
    window.__lenis?.stop()
  }, [reduce])

  useEffect(() => {
    if (!visible || size.w === 0) return
    if (index === GREETINGS.length - 1) {
      const t = setTimeout(() => {
        sessionStorage.setItem(SEEN_KEY, '1')
        document.documentElement.style.overflow = ''
        window.__lenis?.start()
        setVisible(false)
      }, 700)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setIndex((i) => i + 1), index === 0 ? 900 : 150)
    return () => clearTimeout(t)
  }, [index, visible, size.w])

  // The curtain's lower edge bulges down, then flattens as it lifts away.
  const curved = `M0 0 L${size.w} 0 L${size.w} ${size.h} Q${size.w / 2} ${size.h + 300} 0 ${size.h} L0 0`
  const flat = `M0 0 L${size.w} 0 L${size.w} ${size.h} Q${size.w / 2} ${size.h} 0 ${size.h} L0 0`

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0D14] text-[#EEF1F7]"
          style={size.w ? { background: 'transparent' } : undefined}
          exit={
            skipped
              ? { opacity: 0, transition: { duration: 0.2 } }
              : { y: '-100vh', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.15 } }
          }
        >
          {size.w > 0 && (
            <>
              <svg className="absolute top-0 left-0 w-full overflow-visible pointer-events-none" height={size.h}>
                <motion.path
                  className="fill-[#0A0D14]"
                  initial={{ d: curved }}
                  exit={{ d: flat, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.25 } }}
                />
              </svg>
              <motion.p
                key={index}
                className="relative z-10 flex items-center gap-3 text-4xl md:text-6xl font-medium"
                initial={{ opacity: index === 0 ? 0 : 0.75 }}
                animate={{ opacity: 1 }}
                transition={{ duration: index === 0 ? 0.8 : 0.1 }}
              >
                <span className="w-3 h-3 rounded-full bg-primary" />
                {GREETINGS[index]}
              </motion.p>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const wrap = (min: number, max: number, v: number) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

export function VelocityMarquee({ text, baseSpeed = 2 }: { text: string; baseSpeed?: number }) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false })
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`)
  const direction = useRef(-1)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const f = factor.get()
    // Scrolling down pushes the strip one way, scrolling up flips it.
    if (f < 0) direction.current = 1
    else if (f > 0) direction.current = -1
    const move = direction.current * baseSpeed * (delta / 1000) * (1 + Math.abs(f))
    base.set(base.get() + move)
  })

  return (
    <div className="overflow-hidden whitespace-nowrap py-10 select-none" aria-hidden>
      <motion.div className="flex w-max" style={{ x }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className="pr-12 text-[clamp(4rem,12vw,11rem)] font-bold tracking-tighter leading-none text-foreground/[0.07]"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/** Each line slides up from behind a mask, one after another. */
export function RevealLines({
  lines,
  className,
  lineClassName,
  delay = 0,
}: {
  lines: ReactNode[]
  className?: string
  lineClassName?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${lineClassName ?? ''}`}
            initial={reduce ? false : { y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.12, ease: [0.76, 0, 0.24, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** Trailing dot that swells over links and buttons; desktop only. */
export function CustomCursor() {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [mode, setMode] = useState<'idle' | 'link' | 'hidden'>('idle')

  useEffect(() => {
    if (reduce || !fine) return
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target as Element | null
      if (el?.closest('[data-cursor="hide"]')) setMode('hidden')
      else if (el?.closest('a, button, [role="button"], input, textarea, label')) setMode('link')
      else setMode('idle')
    }
    const onLeave = () => setMode('hidden')
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce, fine, x, y])

  if (reduce || !fine) return null
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full bg-white mix-blend-difference"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: mode === 'link' ? 56 : 12,
        height: mode === 'link' ? 56 : 12,
        opacity: mode === 'hidden' ? 0 : 1,
      }}
      transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
    />
  )
}

/** Counts from 0 to `to` the first time it scrolls into view. */
export function CountUp({ to, prefix = '', suffix = '', duration = 1.6 }: { to: number; prefix?: string; suffix?: string; duration?: number }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(reduce ? to : 0)
  useEffect(() => {
    if (reduce || !ref.current) return
    const el = ref.current
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / (duration * 1000))
          const eased = 1 - Math.pow(1 - p, 4)
          setValue(Math.round(eased * to))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration, reduce])
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  )
}
