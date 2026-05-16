'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const languages = [
  { name: 'Malayalam', level: 95, native: true },
  { name: 'English', level: 80, native: false },
  { name: 'Arabic', level: 40, native: false },
]

export default function LanguagesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Chapter indicator */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: '#4ecdc4' }}>
            Languages
          </span>
        </motion.div>

        <motion.div
          className="max-w-3xl mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="text-4xl md:text-6xl font-light mb-6" style={{ color: '#f5f0e8' }}>
            Multilingual{' '}
            <span className="gradient-text font-medium">Educator</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.name}
              className="glass rounded-2xl p-8 text-center group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <h3 className="text-2xl font-light mb-4" style={{ color: '#f5f0e8' }}>
                {lang.name}
              </h3>

              {lang.native && (
                <span className="inline-block text-xs tracking-wider uppercase px-3 py-1 rounded-full mb-4" style={{ background: 'rgba(78, 205, 196, 0.1)', color: '#4ecdc4' }}>
                  Native
                </span>
              )}

              {/* Circular progress */}
              <div className="relative w-24 h-24 mx-auto">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="rgba(78, 205, 196, 0.1)"
                    strokeWidth="4"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#4ecdc4"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 42}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                    animate={isInView ? { strokeDashoffset: 2 * Math.PI * 42 * (1 - lang.level / 100) } : {}}
                    transition={{ duration: 1.5, delay: 0.5 + i * 0.2, ease: [0.23, 1, 0.32, 1] }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-light gradient-text">{lang.level}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
