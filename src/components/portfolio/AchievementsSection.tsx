'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const achievements = [
  {
    title: 'National Conference Participation',
    description: 'Participated in a national-level conference, contributing to discussions on educational innovation and best practices.',
    icon: '🏆',
    category: 'Academic',
    depth: 0,
  },
  {
    title: 'Mappila Song Recognition',
    description: 'Received recognition for Mappila Song performance, showcasing cultural and artistic abilities beyond the classroom.',
    icon: '🎵',
    category: 'Cultural',
    depth: 1,
  },
  {
    title: 'Announcement Coordinator',
    description: 'Served as announcement coordinator for school events, demonstrating leadership and public speaking capabilities.',
    icon: '📢',
    category: 'Leadership',
    depth: 2,
  },
  {
    title: 'School Event Coordination',
    description: 'Coordinated multiple school programs and events, showcasing organizational skills and team management abilities.',
    icon: '🎯',
    category: 'Organization',
    depth: 0,
  },
  {
    title: 'Multi-Subject Teaching',
    description: 'Successfully taught across 8+ subjects including Science, Social Science, Mathematics, English, Malayalam, PE, and Art.',
    icon: '📚',
    category: 'Teaching',
    depth: 1,
  },
  {
    title: 'AI-Integrated Education',
    description: 'Pioneered the integration of AI tools and projector-based teaching in classroom instruction at AUPS Narikkuni.',
    icon: '🤖',
    category: 'Innovation',
    depth: 2,
  },
]

export default function AchievementsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-[200px] opacity-[0.02]"
        style={{ background: 'linear-gradient(135deg, #d4a855, #4ecdc4)' }}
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
            Chapter 07 — Achievement Universe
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
            Achievement{' '}
            <span className="gradient-text font-medium">Universe</span>
          </h2>
          <p className="text-lg" style={{ color: '#8b9dc3' }}>
            Milestones that define the journey — floating in depth, each achievement tells a story of dedication and impact.
          </p>
        </motion.div>

        {/* Floating achievements - grid layout with depth effects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, i) => {
            const depthScale = 1 - achievement.depth * 0.08
            const depthOpacity = 1 - achievement.depth * 0.12

            return (
              <motion.div
                key={achievement.title}
                className="glass rounded-2xl p-6 group cursor-default"
                style={{
                  opacity: depthOpacity,
                }}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={isInView ? { opacity: depthOpacity, y: 0, scale: depthScale } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.4 + i * 0.15,
                  ease: [0.23, 1, 0.32, 1],
                }}
                whileHover={{
                  scale: depthScale * 1.05,
                  y: -8,
                  zIndex: 20,
                  opacity: 1,
                }}
              >
                {/* Floating animation */}
                <div
                  className="animate-float"
                  style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${5 + i % 3}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{achievement.icon}</span>
                    <div>
                      <h3 className="text-sm font-medium" style={{ color: '#f5f0e8' }}>
                        {achievement.title}
                      </h3>
                      <span className="text-xs tracking-wider uppercase" style={{ color: '#4ecdc4' }}>
                        {achievement.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: '#8b9dc3' }}>
                    {achievement.description}
                  </p>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    boxShadow: '0 0 30px rgba(78, 205, 196, 0.1)',
                  }}
                />
              </motion.div>
            )
          })}

          {/* Background depth stars */}
          {Array.from({ length: 30 }, (_, i) => ({
            left: ((i * 41 + 17) % 100),
            top: ((i * 67 + 23) % 100),
            size: (i % 3) + 1,
            color: i % 4 === 0 ? '#4ecdc4' : i % 4 === 1 ? '#d4a855' : 'rgba(245, 240, 232, 0.2)',
            duration: `${2 + (i % 3)}s`,
            delay: `${(i % 4) * 0.8}s`,
          })).map((star, i) => (
            <div
              key={`star-${i}`}
              className="absolute rounded-full animate-twinkle"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                background: star.color,
                '--twinkle-duration': star.duration,
                '--twinkle-delay': star.delay,
              } as React.CSSProperties}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
