'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface CounterProps {
  end: number
  suffix?: string
  label: string
  icon: string
  duration?: number
}

function AnimatedCounter({ end, suffix = '', label, icon, duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const elapsed = (currentTime - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, end, duration])

  return (
    <motion.div
      ref={ref}
      className="glass rounded-2xl p-8 text-center glow-mint group cursor-default"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ scale: 1.05, y: -5 }}
    >
      <span className="text-4xl mb-4 block">{icon}</span>
      <div className="text-4xl md:text-5xl font-light gradient-text mb-2">
        {count}{suffix}
      </div>
      <div className="text-xs tracking-[0.2em] uppercase" style={{ color: '#8b9dc3' }}>
        {label}
      </div>

      {/* Pulse ring on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100"
        style={{ borderColor: 'rgba(78, 205, 196, 0.2)' }}
        initial={{ scale: 1 }}
        whileHover={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </motion.div>
  )
}

const counters = [
  { end: 3, suffix: '+', label: 'Schools Taught', icon: '🏫' },
  { end: 8, suffix: '+', label: 'Subjects Covered', icon: '📚' },
  { end: 100, suffix: '+', label: 'Students Impacted', icon: '👨‍🎓' },
  { end: 5, suffix: '+', label: 'Tech Tools Mastered', icon: '💻' },
  { end: 6, suffix: '+', label: 'Events Coordinated', icon: '🎭' },
  { end: 3, suffix: '', label: 'Languages Spoken', icon: '🗣️' },
]

export default function CountersSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[200px] opacity-[0.02]"
        style={{ background: 'linear-gradient(135deg, #4ecdc4, #d4a855)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Chapter indicator */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: '#4ecdc4' }}>
            Chapter 09 — Impact Numbers
          </span>
        </motion.div>

        {/* Header */}
        <motion.div
          className="max-w-3xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="text-4xl md:text-6xl font-light mb-6" style={{ color: '#f5f0e8' }}>
            Impact in{' '}
            <span className="gradient-text font-medium">Numbers</span>
          </h2>
          <p className="text-lg" style={{ color: '#8b9dc3' }}>
            Every number represents a story of dedication, growth, and educational impact.
          </p>
        </motion.div>

        {/* Counters grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {counters.map((counter, i) => (
            <motion.div
              key={counter.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
            >
              <AnimatedCounter
                end={counter.end}
                suffix={counter.suffix}
                label={counter.label}
                icon={counter.icon}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
