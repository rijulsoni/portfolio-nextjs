'use client'

import { useState } from "react"
import { experiences } from "@/data/bio"
import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Plus } from "lucide-react"
import { SectionHeader } from './section-header'

const ease = [0.76, 0, 0.24, 1] as const

export function Experience() {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})
  const sortedExperiences = [...experiences].sort((a, b) => b.id - a.id)

  return (
    <section className="py-24 md:py-32">
      <SectionHeader
        index="02"
        label="Experience"
        title="Where I’ve worked"
        comment="The teams I’ve been part of and what I shipped there."
      />

      <div>
        {sortedExperiences.map((exp, index) => {
          const isExpanded = !!expanded[exp.id]
          const visibleSkills = isExpanded ? exp.skills : exp.skills.slice(0, 6)
          const current = /present/i.test(exp.date)

          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease, delay: index * 0.05 }}
              className="grid gap-8 border-b border-border py-12 md:grid-cols-[0.9fr_2fr] md:gap-12"
            >
              <div className="flex items-start gap-4 md:flex-col md:gap-5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-border bg-white">
                  {exp.img ? (
                    <Image src={exp.img} alt={`${exp.company} logo`} fill className="object-cover" />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-lg font-semibold text-primary">
                      {exp.company.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-muted-foreground">{exp.date}</p>
                  {exp.location && <p className="mt-1 text-sm text-muted-foreground">{exp.location}</p>}
                  {current && (
                    <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Current
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em]">{exp.role}</h3>
                <p className="mt-2 text-lg text-primary">{exp.company}</p>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{exp.desc}</p>

                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {exp.achievements.map((achievement) => (
                      <li key={achievement} className="flex gap-3 leading-relaxed text-foreground/85">
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-7 flex flex-wrap gap-2">
                  {visibleSkills.map((s) => (
                    <span key={s} className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground">
                      {s}
                    </span>
                  ))}
                  {exp.skills.length > 6 && (
                    <button
                      onClick={() => setExpanded((prev) => ({ ...prev, [exp.id]: !isExpanded }))}
                      className="inline-flex items-center gap-1 rounded-full border border-primary/40 px-3.5 py-1.5 text-sm text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Plus className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-45' : ''}`} />
                      {isExpanded ? 'Show less' : `${exp.skills.length - 6} more`}
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
