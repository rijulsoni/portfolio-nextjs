'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { education } from '@/data/bio'
import { SectionHeader } from './section-header'

const ease = [0.76, 0, 0.24, 1] as const

export function Education() {
  return (
    <section className="py-24 md:py-32">
      <SectionHeader
        index="03"
        label="Education"
        title="Where I studied"
        comment="Degrees, schools and grades."
      />

      <div>
        {education.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease, delay: index * 0.05 }}
            className="group grid items-center gap-6 border-b border-border py-10 md:grid-cols-[0.9fr_2fr_auto] md:gap-12"
          >
            <p className="text-muted-foreground">{edu.date}</p>
            <div className="flex items-center gap-5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-border bg-white">
                <Image src={edu.img} alt="" fill className="object-cover" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-primary">
                  {edu.school}
                </h3>
                <p className="mt-1 text-muted-foreground">{edu.degree}</p>
              </div>
            </div>
            <span className="justify-self-start rounded-full border border-border px-4 py-2 text-sm md:justify-self-end">
              {edu.grade}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
