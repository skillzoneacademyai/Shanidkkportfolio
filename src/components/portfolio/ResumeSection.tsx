'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function ResumeSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-[200px] opacity-[0.03]"
        style={{ background: 'linear-gradient(135deg, #4ecdc4, #d4a855)' }}
      />

      <div className="max-w-4xl mx-auto px-6">
        {/* Chapter indicator */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: '#4ecdc4' }}>
            Chapter 10 — Resume
          </span>
        </motion.div>

        {/* Glassmorphism card */}
        <motion.div
          className="glass-strong rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #4ecdc4, #d4a855, transparent)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #d4a855, #4ecdc4, transparent)' }} />

          {/* Animated corner accents */}
          <motion.div
            className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 rounded-tr-xl"
            style={{ borderColor: 'rgba(78, 205, 196, 0.2)' }}
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 rounded-bl-xl"
            style={{ borderColor: 'rgba(212, 168, 85, 0.2)' }}
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
          />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="text-6xl mb-6 block">📄</span>

            <h2 className="text-3xl md:text-5xl font-light mb-4" style={{ color: '#f5f0e8' }}>
              Download My{' '}
              <span className="gradient-text font-medium">Resume</span>
            </h2>

            <p className="text-lg mb-8 max-w-lg mx-auto" style={{ color: '#8b9dc3' }}>
              Get a comprehensive overview of my qualifications, experience, and skills in a professional document format.
            </p>

            <motion.a
              href="/Muhammed_Shanid_KK_TeacherCV.pdf"
              download
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-lg font-medium transition-all duration-300 magnetic-btn"
              style={{
                background: 'linear-gradient(135deg, #4ecdc4, #2db5ab)',
                color: '#0a1628',
              }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(78, 205, 196, 0.3)' }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download CV
            </motion.a>

            <p className="mt-4 text-xs" style={{ color: '#8b9dc3' }}>
              PDF format • Professional layout
            </p>
          </motion.div>

          {/* Shimmer effect */}
          <div className="absolute inset-0 animate-shimmer pointer-events-none" />
        </motion.div>
      </div>
    </section>
  )
}
