'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const philosophyPoints = [
  {
    icon: '🌱',
    title: 'Child-Centered Learning',
    description: 'Every child learns differently. My approach centers on understanding each student\'s unique needs, abilities, and learning pace to create an inclusive classroom environment.',
  },
  {
    icon: '🎯',
    title: 'Activity-Oriented Methods',
    description: 'Learning by doing. Through hands-on activities, experiments, and interactive projects, students develop deeper understanding and retain knowledge longer.',
  },
  {
    icon: '🤝',
    title: 'Collaborative Learning',
    description: 'Building social skills and teamwork. Group activities and peer learning foster communication, empathy, and collective problem-solving abilities.',
  },
  {
    icon: '💡',
    title: 'Interactive Teaching',
    description: 'Engagement through participation. Using technology, discussions, and creative methods to keep every student actively involved in the learning process.',
  },
]

export default function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] opacity-[0.03]"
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
            Chapter 03 — Teaching Philosophy
          </span>
        </motion.div>

        {/* Section header */}
        <motion.div
          className="max-w-3xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="text-4xl md:text-6xl font-light mb-6" style={{ color: '#f5f0e8' }}>
            My Teaching{' '}
            <span className="gradient-text font-medium">Philosophy</span>
          </h2>
          <p className="text-lg" style={{ color: '#8b9dc3' }}>
            Education is not the filling of a pail, but the lighting of a fire.
            Every classroom is a universe of potential waiting to be unlocked.
          </p>
        </motion.div>

        {/* Philosophy cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {philosophyPoints.map((point, i) => (
            <motion.div
              key={point.title}
              className="group glass rounded-2xl p-8 relative overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(circle at 50% 50%, rgba(78, 205, 196, 0.05) 0%, transparent 70%)' }}
              />

              <div className="relative z-10">
                <span className="text-4xl mb-4 block">{point.icon}</span>
                <h3 className="text-xl font-medium mb-3" style={{ color: '#f5f0e8' }}>
                  {point.title}
                </h3>
                <p className="leading-relaxed" style={{ color: '#8b9dc3' }}>
                  {point.description}
                </p>
              </div>

              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-20 h-20 opacity-10 group-hover:opacity-20 transition-opacity"
                style={{
                  background: 'radial-gradient(circle at 100% 0%, #4ecdc4, transparent 70%)',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="chapter-divider mb-8" />
          <blockquote className="text-xl md:text-2xl font-light italic max-w-2xl mx-auto" style={{ color: '#8b9dc3' }}>
            &ldquo;The art of teaching is the art of assisting discovery.&rdquo;
          </blockquote>
          <p className="mt-4 text-sm tracking-wider uppercase" style={{ color: '#4ecdc4' }}>
            — Mark Van Doren
          </p>
        </motion.div>
      </div>
    </section>
  )
}
