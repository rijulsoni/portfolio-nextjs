"use client"

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import Typewriter from "typewriter-effect"
import { Github, Linkedin, Instagram, ArrowUpRight, Download } from 'lucide-react'
import { Bio } from '@/data/bio'
import dynamic from 'next/dynamic'
import { CountUp, Magnetic, RevealLines, VelocityMarquee, scrollToTarget } from '@/components/fx'

const Contact = dynamic(() => import('@/components/contact-form'), { ssr: false })
const SkillsSection = dynamic(() => import('@/components/skills-section'), { ssr: false })
const Experience = dynamic(() => import('@/components/experience-section').then(mod => mod.Experience), { ssr: false })
const Education = dynamic(() => import('@/components/education-section').then(mod => mod.Education), { ssr: false })
const Projects = dynamic(() => import('@/components/projects-section').then(mod => mod.Projects), { ssr: false })
const PersonalProjects = dynamic(() => import('@/components/personal-projects').then(mod => mod.PersonalProjects), { ssr: false })

export default function Page() {
  const sectionRefs = {
    about: useRef<HTMLElement | null>(null),
    skills: useRef<HTMLElement>(null),
    experience: useRef<HTMLElement>(null),
    education: useRef<HTMLElement>(null),
    work: useRef<HTMLElement>(null),
    projects: useRef<HTMLElement>(null),
    contact: useRef<HTMLElement>(null),
  }

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash && sectionRefs[hash as keyof typeof sectionRefs]?.current) {
      scrollToTarget(`#${hash}`)
    }
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1)
      if (hash && sectionRefs[hash as keyof typeof sectionRefs]?.current) {
        scrollToTarget(`#${hash}`)
      }
    })
  }, [])

  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  // Only drift and fade the hero text on wide screens: on phones the hero is
  // taller than the viewport and the text would fade while it is being read.
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    setWide(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setWide(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  const textYWide = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fadeWide = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const [first, last] = Bio.name.split(' ')

  return (
    <div className="w-full">
      <section
        id="about"
        ref={(el) => {
          sectionRefs.about.current = el
          heroRef.current = el
        }}
        className="relative min-h-[calc(100svh-4rem)] flex items-center overflow-hidden bg-radial-soft"
      >
        <div className="container mx-auto px-6 py-16 lg:py-20 relative z-10">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-center">
            <motion.div style={wide ? { y: textYWide, opacity: fadeWide } : undefined} className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 backdrop-blur px-4 py-2 text-sm text-muted-foreground mb-8"
              >
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-500 animate-ping-soft" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                </span>
                Available for work · Mohali, India
              </motion.div>

              <h1 className="font-semibold tracking-[-0.045em] leading-[0.92] text-[clamp(3.75rem,11vw,9.5rem)] mb-8">
                <RevealLines
                  delay={0.25}
                  lines={[first, <span key="last" className="text-gradient">{last}.</span>]}
                />
              </h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 mb-8 text-lg sm:text-xl"
              >
                <span className="font-medium">{Bio.headline}</span>
                <span className="hidden sm:block h-px w-10 bg-border" />
                <span className="text-primary min-h-7">
                  <Typewriter
                    options={{
                      strings: Bio.roles,
                      autoStart: true,
                      loop: true,
                      cursor: '|',
                      delay: 55,
                      deleteSpeed: 28,
                    }}
                  />
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95, duration: 0.6 }}
                className="text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed"
              >
                {Bio.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="flex flex-wrap items-center gap-3"
              >
                <Magnetic>
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-shadow hover:shadow-xl hover:shadow-primary/40"
                  >
                    View my work
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={Bio.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fill-hover inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-base font-medium"
                  >
                    <Download className="w-4 h-4" />
                    Resume
                  </a>
                </Magnetic>
                <div className="flex items-center gap-2 sm:ml-2">
                  {[
                    { icon: Github, href: Bio.github, label: 'GitHub' },
                    { icon: Linkedin, href: Bio.linkedin, label: 'LinkedIn' },
                    { icon: Instagram, href: Bio.insta, label: 'Instagram' },
                  ].map((social) => (
                    <Magnetic key={social.label} strength={0.4}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="fill-hover flex w-12 h-12 items-center justify-center rounded-full border border-border text-muted-foreground"
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="order-1 lg:order-2 relative mx-auto w-full max-w-[18rem] sm:max-w-sm lg:max-w-none"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-primary/30 via-accent/10 to-transparent blur-3xl" />
              <motion.div
                className="absolute -left-14 top-12 z-20 hidden sm:flex items-center gap-3 rounded-2xl border border-border bg-card/85 py-3 pl-3 pr-5 shadow-2xl shadow-black/30 backdrop-blur-md"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                transition={{
                  opacity: { delay: 1.1, duration: 0.6 },
                  x: { delay: 1.1, duration: 0.6 },
                  y: { delay: 1.7, duration: 5, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <div className="flex -space-x-2.5">
                  {[
                    { src: '/icons/react.svg', alt: 'React' },
                    { src: '/icons/nodejs.svg', alt: 'Node.js' },
                    { src: '/icons/rails.svg', alt: 'Ruby on Rails' },
                    { src: '/icons/mysql.svg', alt: 'MySQL' },
                  ].map((t) => (
                    <span
                      key={t.alt}
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-card bg-white"
                    >
                      <Image src={t.src} alt={t.alt} width={20} height={20} className="object-contain" />
                    </span>
                  ))}
                </div>
                <div className="leading-tight">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Daily stack</p>
                  <p className="text-sm font-medium">React · Node · Rails · MySQL</p>
                </div>
              </motion.div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card">
                <motion.div className="absolute inset-[-10%]" style={{ y: photoY }}>
                  <Image
                    src={Bio.profile}
                    alt={Bio.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 24rem, 32rem"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 px-4 py-3 text-white">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">Currently</p>
                    <p className="text-sm font-medium">Building at Jungleworks</p>
                  </div>
                  <span className="flex w-9 h-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          Scroll
          <motion.span
            className="block h-10 w-px bg-gradient-to-b from-primary to-transparent origin-top"
            animate={{ scaleY: [0, 1, 0], originY: [0, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      <section aria-label="Highlights" className="container mx-auto px-6 pt-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-border bg-border lg:grid-cols-4">
          {[
            { to: 35, suffix: '%', label: 'faster delivery assignment on Yelo' },
            { to: 120, suffix: '+', label: 'merchant storefronts served' },
            { to: 4, suffix: '', label: 'payment gateways integrated' },
            { to: 3, suffix: '+ yrs', label: 'shipping production software' },
          ].map((s) => (
            <div key={s.label} className="group flex flex-col bg-background p-6 sm:p-8 lg:p-10 transition-colors hover:bg-card">
              <dt className="order-2 mt-3 text-sm sm:text-base text-muted-foreground">{s.label}</dt>
              <dd className="order-1 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] transition-colors group-hover:text-primary">
                <CountUp to={s.to} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <VelocityMarquee text={`${Bio.name} — Full-Stack Engineer — `} />

      <div className="container mx-auto px-6">
        <SkillsSection />
        <section id="experience" ref={sectionRefs.experience}>
          <Experience />
        </section>
        <section id="education" ref={sectionRefs.education}>
          <Education />
        </section>
        <section id="work" ref={sectionRefs.work}>
          <Projects />
        </section>
        <section id="projects" ref={sectionRefs.projects}>
          <PersonalProjects />
        </section>
        <section id="contact" ref={sectionRefs.contact}>
          <Contact />
        </section>
      </div>
    </div>
  )
}