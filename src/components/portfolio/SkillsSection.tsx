'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Skill {
  name: string
  category: string
  level: number
  icon: string
  x: number
  y: number
}

const skills: Skill[] = [
  { name: 'Classroom Management', category: 'Teaching', level: 90, icon: '🏫', x: 50, y: 20 },
  { name: 'Activity-Based Learning', category: 'Methodology', level: 95, icon: '🎯', x: 25, y: 35 },
  { name: 'Educational Technology', category: 'Technology', level: 85, icon: '💻', x: 75, y: 35 },
  { name: 'AI Tools', category: 'Technology', level: 80, icon: '🤖', x: 15, y: 55 },
  { name: 'Projector Teaching', category: 'Technology', level: 85, icon: '📽️', x: 40, y: 50 },
  { name: 'Canva', category: 'Design', level: 88, icon: '🎨', x: 65, y: 55 },
  { name: 'PowerPoint', category: 'Design', level: 90, icon: '📊', x: 85, y: 55 },
  { name: 'Poster Design', category: 'Design', level: 82, icon: '🖼️', x: 30, y: 70 },
  { name: 'Video Editing', category: 'Creative', level: 78, icon: '🎬', x: 55, y: 72 },
  { name: 'Lesson Planning', category: 'Teaching', level: 92, icon: '📋', x: 80, y: 75 },
  { name: 'Student Engagement', category: 'Teaching', level: 95, icon: '💡', x: 45, y: 85 },
  { name: 'Co-curricular', category: 'Teaching', level: 87, icon: '🎭', x: 70, y: 88 },
]

const categoryColors: Record<string, string> = {
  Teaching: '#4ecdc4',
  Methodology: '#7eddd6',
  Technology: '#d4a855',
  Design: '#e8a0c0',
  Creative: '#8b9dc3',
}

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null)

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full blur-[150px] opacity-[0.03]"
        style={{ background: '#d4a855' }}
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
            Chapter 04 — Skills Galaxy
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
            Skills{' '}
            <span className="gradient-text font-medium">Constellation</span>
          </h2>
          <p className="text-lg" style={{ color: '#8b9dc3' }}>
            An interactive galaxy of expertise. Explore each skill star and discover the depth of capabilities.
          </p>
        </motion.div>

        {/* Constellation container */}
        <motion.div
          className="relative w-full aspect-square max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.1 }}>
            {skills.map((skill, i) =>
              skills.slice(i + 1).map((otherSkill, j) => {
                const dist = Math.sqrt(
                  Math.pow(skill.x - otherSkill.x, 2) + Math.pow(skill.y - otherSkill.y, 2)
                )
                if (dist < 30) {
                  return (
                    <line
                      key={`${i}-${j}`}
                      x1={`${skill.x}%`}
                      y1={`${skill.y}%`}
                      x2={`${otherSkill.x}%`}
                      y2={`${otherSkill.y}%`}
                      stroke={categoryColors[skill.category]}
                      strokeWidth="0.5"
                    />
                  )
                }
                return null
              })
            )}
          </svg>

          {/* Skill stars */}
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="absolute cursor-pointer group"
              style={{
                left: `${skill.x}%`,
                top: `${skill.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
              onClick={() => setHoveredSkill(hoveredSkill?.name === skill.name ? null : skill)}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 1.2 }}
            >
              {/* Star glow */}
              <div
                className="absolute inset-0 rounded-full blur-md transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                style={{
                  width: 60,
                  height: 60,
                  left: -20,
                  top: -20,
                  background: categoryColors[skill.category],
                  opacity: hoveredSkill?.name === skill.name ? 0.2 : 0,
                }}
              />

              {/* Star dot */}
              <div
                className="w-3 h-3 rounded-full animate-twinkle"
                style={{
                  background: categoryColors[skill.category],
                  boxShadow: `0 0 10px ${categoryColors[skill.category]}40`,
                  '--twinkle-duration': `${3 + i % 3}s`,
                  '--twinkle-delay': `${i * 0.3}s`,
                } as React.CSSProperties}
              />

              {/* Label */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 top-6 whitespace-nowrap"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: hoveredSkill?.name === skill.name ? 1 : 0.5, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-xs" style={{ color: '#8b9dc3' }}>
                  {skill.icon} {skill.name}
                </span>
              </motion.div>

              {/* Expanded card on hover */}
              {hoveredSkill?.name === skill.name && (
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 top-10 glass rounded-xl p-4 min-w-[200px] z-20 glow-mint"
                  initial={{ opacity: 0, y: -10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{skill.icon}</span>
                    <span className="text-sm font-medium" style={{ color: '#f5f0e8' }}>{skill.name}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs uppercase tracking-wider" style={{ color: categoryColors[skill.category] }}>
                      {skill.category}
                    </span>
                  </div>
                  {/* Level bar */}
                  <div className="w-full h-1.5 rounded-full mt-2" style={{ background: 'rgba(78, 205, 196, 0.1)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: categoryColors[skill.category] }}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    />
                  </div>
                  <div className="text-right mt-1">
                    <span className="text-xs" style={{ color: '#8b9dc3' }}>{skill.level}%</span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Category legend */}
        <motion.div
          className="flex flex-wrap justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          {Object.entries(categoryColors).map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: color }} />
              <span className="text-xs uppercase tracking-wider" style={{ color: '#8b9dc3' }}>
                {cat}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
