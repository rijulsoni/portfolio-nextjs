import { motion } from 'framer-motion'

export function SectionHeader({
  index,
  label,
  title,
  comment,
  align = 'left',
}: {
  index: string
  /** Small label above the title. */
  label: string
  title: string
  comment: string
  align?: 'left' | 'center'
}) {
  const center = align === 'center'
  const ease = [0.76, 0, 0.24, 1] as const
  return (
    <div className={`mb-14 md:mb-16 ${center ? 'text-center' : ''}`}>
      <div className={`flex items-end gap-6 ${center ? 'justify-center' : 'justify-between'}`}>
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className={`flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-muted-foreground mb-5 ${center ? 'justify-center' : ''}`}
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            {label}
          </motion.p>
          <motion.h2
            className="overflow-hidden pb-[0.06em] text-[clamp(2.5rem,6vw,5rem)] font-semibold tracking-[-0.04em] leading-[1.02]"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.span
              className="block"
              variants={{ hidden: { y: '105%' }, shown: { y: 0 } }}
              transition={{ duration: 0.9, ease }}
            >
              {title}
            </motion.span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`mt-5 text-lg text-muted-foreground max-w-xl ${center ? 'mx-auto' : ''}`}
          >
            {comment}
          </motion.p>
        </div>
        {!center && (
          <span className="hidden md:block text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_hsl(var(--foreground)/0.2)] select-none">
            {index}
          </span>
        )}
      </div>
      <motion.div
        className="mt-8 h-px bg-border origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.2, ease, delay: 0.1 }}
      />
    </div>
  )
}
