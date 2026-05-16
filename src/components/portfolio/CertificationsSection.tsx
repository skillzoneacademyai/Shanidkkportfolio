'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const certifications = [
  {
    title: 'KTET Category I',
    subtitle: 'Kerala Teacher Eligibility Test',
    description: 'Certified eligibility for Lower Primary teaching in Kerala state — validating expertise in child pedagogy, language, mathematics, and environmental science.',
    year: 'Certified',
    icon: '✅',
    color: '#4ecdc4',
  },
  {
    title: 'Diploma in Elementary Education',
    subtitle: 'DIET Kozhikode',
    description: 'Comprehensive two-year diploma covering elementary education pedagogy, child psychology, curriculum development, and practical teaching methodology.',
    year: '2022–2024',
    icon: '🎓',
    color: '#d4a855',
  },
  {
    title: 'BA Politics',
    subtitle: 'Sree Narayana Guru Open University',
    description: 'Ongoing bachelor\'s degree expanding knowledge in political science, governance, and social studies — enriching social science teaching capabilities.',
    year: 'Ongoing',
    icon: '📚',
    color: '#7eddd6',
  },
]

const experience = [
  {
    title: 'Daily Wage Teacher',
    school: 'AUPS Narikkuni',
    period: '2025–2026',
    type: 'Current Position',
    responsibilities: [
      'Lower primary classroom activities',
      'Lesson planning & curriculum design',
      'Classroom management & discipline',
      'Student engagement & participation',
      'School program coordination',
      'AI-supported & projector-based teaching',
    ],
    color: '#4ecdc4',
  },
  {
    title: 'Teaching Intern',
    school: 'GMLPS Kalaranthiri',
    period: 'Internship',
    type: 'Internship',
    responsibilities: [
      'General Science instruction',
      'Social Science teaching',
      'Malayalam language lessons',
    ],
    color: '#d4a855',
  },
  {
    title: 'Teaching Intern',
    school: 'GHSS Payambra',
    period: 'Internship',
    type: 'Internship',
    responsibilities: [
      'English language instruction',
      'Mathematics teaching',
      'Physical Education coordination',
      'Art education',
    ],
    color: '#7eddd6',
  },
]

export default function CertificationsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[150px] opacity-[0.03]"
        style={{ background: '#4ecdc4' }}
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
            Chapter 06 — Certifications & Experience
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
            Qualifications &{' '}
            <span className="gradient-text font-medium">Experience</span>
          </h2>
        </motion.div>

        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              className="group glass rounded-2xl p-6 relative overflow-hidden"
              initial={{ opacity: 0, y: 40, rotateY: 5 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }}
              />

              <div className="text-4xl mb-4">{cert.icon}</div>
              <div className="mb-1 text-xs tracking-wider uppercase" style={{ color: cert.color }}>
                {cert.year}
              </div>
              <h3 className="text-lg font-medium mb-1" style={{ color: '#f5f0e8' }}>
                {cert.title}
              </h3>
              <p className="text-sm mb-3" style={{ color: cert.color }}>
                {cert.subtitle}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#8b9dc3' }}>
                {cert.description}
              </p>

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ boxShadow: `inset 0 0 30px ${cert.color}08` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Experience Timeline */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-light mb-10" style={{ color: '#f5f0e8' }}>
            Professional <span style={{ color: '#4ecdc4' }}>Journey</span>
          </h3>
        </motion.div>

        <div className="space-y-8">
          {experience.map((exp, i) => (
            <motion.div
              key={`${exp.school}-${i}`}
              className="relative glass rounded-2xl p-8 group"
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 + i * 0.2, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Left accent */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                style={{ background: exp.color }}
              />

              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="text-xs tracking-wider uppercase px-3 py-1 rounded-full"
                      style={{ background: `${exp.color}15`, color: exp.color }}
                    >
                      {exp.type}
                    </span>
                    <span className="text-xs" style={{ color: '#8b9dc3' }}>{exp.period}</span>
                  </div>
                  <h4 className="text-lg font-medium mb-1" style={{ color: '#f5f0e8' }}>
                    {exp.title}
                  </h4>
                  <p className="text-sm mb-4" style={{ color: exp.color }}>
                    {exp.school}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.responsibilities.map((resp) => (
                      <span
                        key={resp}
                        className="text-xs px-3 py-1.5 rounded-full"
                        style={{ background: 'rgba(78, 205, 196, 0.06)', color: '#8b9dc3' }}
                      >
                        {resp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
