"use client"

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Bio } from '@/data/bio'
import { Magnetic, scrollToTarget } from './fx'

const socials = [
  { label: 'GitHub', href: Bio.github },
  { label: 'LinkedIn', href: Bio.linkedin },
  { label: 'Instagram', href: Bio.insta },
  { label: 'X', href: 'https://x.com/Rijulsoniii' },
]

function LocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata',
      }).format(new Date())
    setTime(fmt())
    const id = setInterval(() => setTime(fmt()), 30_000)
    return () => clearInterval(id)
  }, [])
  return <span suppressHydrationWarning>{time ? `${time} IST` : 'IST'}</span>
}

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  // The page above bulges into the footer, then flattens as the footer arrives.
  const curve = useTransform(scrollYProgress, [0, 0.9], [110, 0])
  const buttonX = useTransform(scrollYProgress, [0, 1], [-80, 0])
  const headingY = useTransform(scrollYProgress, [0, 1], [-60, 0])

  return (
    <footer ref={ref} className="relative bg-[#0E1220] text-[#EEF1F7] overflow-hidden">
      <motion.div className="relative w-full" style={{ height: curve }} aria-hidden>
        <div className="absolute left-[-10%] top-0 h-full w-[120%] rounded-b-[50%] bg-background shadow-[0_40px_60px_rgba(0,0,0,0.25)]" />
      </motion.div>

      <div className="container mx-auto px-6 pt-20 md:pt-28 pb-10">
        <motion.div style={{ y: headingY }} className="max-w-5xl">
          <div className="flex items-center gap-5 md:gap-7">
            <span className="relative h-16 w-16 md:h-24 md:w-24 shrink-0 overflow-hidden rounded-full">
              <Image src={Bio.profile} alt="" fill sizes="96px" className="object-cover" />
            </span>
            <h2 className="text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              Let&rsquo;s work
            </h2>
          </div>
          <h2 className="text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] mt-2">
            together
          </h2>
        </motion.div>

        <div className="relative mt-16 md:mt-20 mb-14">
          <div className="h-px w-full bg-white/15" />
          <motion.div style={{ x: buttonX, y: '-50%' }} className="absolute right-[6%] md:right-[12%] top-0">
            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={() => scrollToTarget('#contact')}
                className="flex h-32 w-32 md:h-44 md:w-44 items-center justify-center rounded-full bg-primary text-base md:text-lg font-medium text-primary-foreground transition-[filter] hover:brightness-110"
              >
                Get in touch
              </button>
            </Magnetic>
          </motion.div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <a
              href={`mailto:${Bio.email}`}
              className="fill-hover inline-flex rounded-full border border-white/20 px-7 py-4 text-base"
            >
              {Bio.email}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={Bio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="fill-hover inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-base"
            >
              LinkedIn <ArrowUpRight className="w-4 h-4" />
            </a>
          </Magnetic>
        </div>

        <div className="mt-24 md:mt-32 flex flex-col-reverse gap-8 md:flex-row md:items-end md:justify-between text-sm">
          <div className="flex gap-10">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/45">Version</p>
              <p>{new Date().getFullYear()} © Rijul Soni</p>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/45">Local time</p>
              <p>
                <LocalTime />
              </p>
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/45">Socials</p>
            <ul className="flex flex-wrap gap-6">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-block"
                  >
                    {s.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
