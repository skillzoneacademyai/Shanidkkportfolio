'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 'D.El.Ed', label: 'Qualification' },
  { value: 'KTET', label: 'Certified' },
  { value: '3+', label: 'Schools' },
  { value: '8+', label: 'Subjects' },
]

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[120px] opacity-[0.03]"
        style={{ background: '#4ecdc4' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.02]"
        style={{ background: '#d4a855' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Chapter indicator */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: '#4ecdc4' }}>
            Chapter 02 — About
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left - Photo composition */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              {/* Decorative frame */}
              <div
                className="absolute -inset-4 rounded-2xl border opacity-20"
                style={{ borderColor: '#4ecdc4' }}
              />
              <div
                className="absolute -inset-8 rounded-3xl border opacity-10"
                style={{ borderColor: '#d4a855' }}
              />

              {/* Main photo */}
              <div className="relative rounded-2xl overflow-hidden h-full glass">
                <img
                  src="/teacher-photo.png"
                  alt="Muhammed Shanid KK"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10, 22, 40, 0.7) 0%, transparent 50%)' }} />

                {/* Name overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-semibold mb-1" style={{ color: '#f5f0e8' }}>
                    Muhammed Shanid KK
                  </h3>
                  <p className="text-sm tracking-wider uppercase" style={{ color: '#4ecdc4' }}>
                    Primary School Educator
                  </p>
                </div>
              </div>

              {/* Floating accent elements */}
              <motion.div
                className="absolute -right-6 top-1/4 glass rounded-xl px-4 py-3 glow-mint"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-xs" style={{ color: '#4ecdc4' }}>🎓 D.El.Ed</span>
              </motion.div>

              <motion.div
                className="absolute -left-6 bottom-1/3 glass rounded-xl px-4 py-3"
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-xs" style={{ color: '#d4a855' }}>✅ KTET</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-8" style={{ color: '#f5f0e8' }}>
              Dedicated{' '}
              <span className="gradient-text font-medium">Educator</span>
            </h2>

            <div className="space-y-6">
              <motion.p
                className="text-lg leading-relaxed"
                style={{ color: '#8b9dc3' }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                Dedicated and student-focused educator with <span style={{ color: '#4ecdc4' }}>D.El.Ed qualification</span> and
                <span style={{ color: '#4ecdc4' }}> KTET Category I certification</span>. Experienced in Lower Primary
                and Upper Primary classrooms through internships and teaching experience.
              </motion.p>

              <motion.p
                className="text-lg leading-relaxed"
                style={{ color: '#8b9dc3' }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                Skilled in <span style={{ color: '#d4a855' }}>classroom management</span>, activity-based learning,
                educational technology integration, co-curricular coordination, and
                <span style={{ color: '#d4a855' }}> AI-supported teaching methods</span>.
              </motion.p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass rounded-xl p-4 text-center glow-mint"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1 + i * 0.15, duration: 0.8 }}
                >
                  <div className="text-2xl font-semibold gradient-text mb-1">{stat.value}</div>
                  <div className="text-xs tracking-wider uppercase" style={{ color: '#8b9dc3' }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Education badges */}
            <motion.div
              className="flex flex-wrap gap-3 mt-8"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <span className="glass rounded-full px-4 py-2 text-xs" style={{ color: '#4ecdc4' }}>
                📐 D.El.Ed — DIET Kozhikode
              </span>
              <span className="glass rounded-full px-4 py-2 text-xs" style={{ color: '#d4a855' }}>
                🎓 BA Politics — SNG Open University
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
