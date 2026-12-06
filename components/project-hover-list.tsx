"use client"

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/bio'

/**
 * Desktop project list: hovering a row shows its screenshot in a card that
 * trails the cursor, plus a round "View" button that follows a little faster.
 */
export function ProjectHoverList() {
  const [active, setActive] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const cardX = useSpring(x, { stiffness: 150, damping: 20, mass: 0.5 })
  const cardY = useSpring(y, { stiffness: 150, damping: 20, mass: 0.5 })
  const dotX = useSpring(x, { stiffness: 300, damping: 25, mass: 0.3 })
  const dotY = useSpring(y, { stiffness: 300, damping: 25, mass: 0.3 })

  const project = active === null ? null : projects[active]

  return (
    <div
      className="relative hidden lg:block"
      data-cursor="hide"
      onPointerMove={(e) => {
        x.set(e.clientX)
        y.set(e.clientY)
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="border-t border-border">
        {projects.map((p, i) => {
          const href = p.webapp || p.github
          const dimmed = active !== null && active !== i
          return (
            <li key={p.id} className="border-b border-border">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[1fr_auto] items-center gap-8 py-10 px-2 cursor-none focus-visible:outline-none"
              >
                <div
                  className={`transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    dimmed ? 'opacity-30' : 'opacity-100'
                  } group-hover:translate-x-3`}
                >
                  <h3 className="text-[clamp(2.25rem,4.5vw,4.25rem)] font-semibold tracking-[-0.035em] leading-none">
                    {p.title.split(':')[0]}
                  </h3>
                  <p className="mt-3 text-muted-foreground">{p.title.split(':')[1]?.trim() ?? p.category}</p>
                </div>
                <div
                  className={`text-right transition-opacity duration-500 ${dimmed ? 'opacity-30' : 'opacity-100'}`}
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{p.category}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{p.tags.slice(0, 3).join(' · ')}</p>
                </div>
              </a>
            </li>
          )
        })}
      </ul>

      <AnimatePresence>
        {project && (
          <>
            <motion.div
              key="card"
              className="pointer-events-none fixed left-0 top-0 z-40 w-[26rem]"
              style={{ x: cardX, y: cardY, translateX: '-50%', translateY: '-50%' }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-card border border-border shadow-2xl">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={project.id}
                    className="absolute inset-0"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="26rem"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
            <motion.div
              key="dot"
              className="pointer-events-none fixed left-0 top-0 z-40 flex h-20 w-20 items-center justify-center gap-1 rounded-full bg-primary text-sm font-medium text-primary-foreground"
              style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
            >
              View <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
