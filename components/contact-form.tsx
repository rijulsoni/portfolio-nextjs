"use client"

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Bio } from '@/data/bio'
import { SectionHeader } from './section-header'

const fields = [
  { id: 'name', name: 'fullname', type: 'text', label: 'What’s your name?', placeholder: 'John Doe' },
  { id: 'email', name: 'email', type: 'email', label: 'What’s your email?', placeholder: 'john@example.com' },
] as const

const inputClass =
  'w-full bg-transparent border-0 border-b border-border px-0 py-4 text-xl placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-0 transition-colors'

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32">
      <SectionHeader
        index="06"
        label="Contact"
        title="Let’s talk"
        comment="Have a role, a project or a question? Send a message and I’ll reply within a day."
      />

      <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
        <form
          action="https://public.herotofu.com/v1/145ea390-2af7-11ef-b435-b1ba21672864"
          method="post"
          acceptCharset="UTF-8"
          className="space-y-10"
        >
          {fields.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="flex gap-6"
            >
              <span className="pt-5 text-sm tabular-nums text-muted-foreground">0{i + 1}</span>
              <div className="flex-1">
                <label htmlFor={f.id} className="block text-lg font-medium">
                  {f.label}
                </label>
                <input id={f.id} name={f.name} type={f.type} required placeholder={f.placeholder} className={inputClass} />
              </div>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="flex gap-6"
          >
            <span className="pt-5 text-sm tabular-nums text-muted-foreground">03</span>
            <div className="flex-1">
              <label htmlFor="message" className="block text-lg font-medium">
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Hello Rijul, can you help me with…"
                className={`${inputClass} resize-none`}
              />
            </div>
          </motion.div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="ml-auto flex h-36 w-36 items-center justify-center gap-1.5 rounded-full bg-primary text-lg font-medium text-primary-foreground shadow-xl shadow-primary/25"
          >
            Send it <ArrowUpRight className="h-5 w-5" />
          </motion.button>
        </form>

        <aside className="space-y-10 lg:pt-4">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact details</p>
            <a href={`mailto:${Bio.email}`} className="text-lg underline-offset-4 hover:text-primary hover:underline">
              {Bio.email}
            </a>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">Based in</p>
            <p className="text-lg">Mohali, Punjab, India</p>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">Socials</p>
            <ul className="space-y-2 text-lg">
              {[
                ['GitHub', Bio.github],
                ['LinkedIn', Bio.linkedin],
                ['Instagram', Bio.insta],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-primary hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Contact
