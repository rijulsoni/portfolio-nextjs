"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Braces, KeyRound, Webhook, ShieldCheck, CreditCard } from 'lucide-react'
import { skills } from '@/data/bio'
import { SectionHeader } from './section-header'

const fallbackIcon = (name: string) => {
  if (name.includes('REST') || name.includes('API')) return <Braces className="w-4 h-4 text-primary" />
  if (name.includes('JWT') || name.includes('Token')) return <KeyRound className="w-4 h-4 text-primary" />
  if (name.includes('Webhook')) return <Webhook className="w-4 h-4 text-primary" />
  if (name.includes('Worldpay') || name.includes('Elavon') || name.includes('Card')) return <CreditCard className="w-4 h-4 text-primary" />
  return <ShieldCheck className="w-4 h-4 text-primary" />
}

const ease = [0.76, 0, 0.24, 1] as const

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 md:py-32">
      <SectionHeader
        index="01"
        label="Stack"
        title="What I work with"
        comment="Grouped by layer: frontend, backend, data, payments and infrastructure."
      />

      <div>
        {skills.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease, delay: i * 0.05 }}
            className="group grid gap-6 border-b border-border py-10 md:grid-cols-[0.9fr_2fr] md:gap-12"
          >
            <div className="flex items-baseline gap-4">
              <span className="text-sm tabular-nums text-muted-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-primary">
                {category.title}
              </h3>
            </div>
            <ul className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-2.5 rounded-full border border-border bg-card/60 py-2 pl-2 pr-5 text-base transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                >
                  <span className={`flex h-8 w-8 items-center justify-center overflow-hidden rounded-full ${skill.onWhite ? 'bg-white' : 'bg-secondary'}`}>
                    {skill.image ? (
                      <Image
                        src={skill.image}
                        alt=""
                        width={18}
                        height={18}
                        className={`object-contain${skill.mono ? ' dark:invert' : ''}`}
                      />
                    ) : (
                      fallbackIcon(skill.name)
                    )}
                  </span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
