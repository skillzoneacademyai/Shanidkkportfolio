'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const galleryItems = [
  {
    title: 'AI-Integrated Classroom',
    description: 'Using AI tools and projector technology to deliver next-generation lessons at AUPS Narikkuni.',
    category: 'AI Teaching',
    gradient: 'linear-gradient(135deg, rgba(78, 205, 196, 0.3), rgba(10, 22, 40, 0.8))',
    icon: '🤖',
  },
  {
    title: 'Activity-Based Learning',
    description: 'Engaging students through hands-on activities and interactive experiments in the classroom.',
    category: 'Teaching',
    gradient: 'linear-gradient(135deg, rgba(212, 168, 85, 0.3), rgba(10, 22, 40, 0.8))',
    icon: '🎯',
  },
  {
    title: 'Cultural Performance',
    description: 'Mappila Song recognition — showcasing cultural talents and artistic abilities.',
    category: 'Cultural',
    gradient: 'linear-gradient(135deg, rgba(126, 221, 214, 0.3), rgba(10, 22, 40, 0.8))',
    icon: '🎵',
  },
  {
    title: 'Science Education',
    description: 'Making science come alive through experiments and visual demonstrations.',
    category: 'Science',
    gradient: 'linear-gradient(135deg, rgba(78, 205, 196, 0.2), rgba(212, 168, 85, 0.2))',
    icon: '🔬',
  },
  {
    title: 'Student Engagement',
    description: 'Creating vibrant, participatory classroom environments where every student is involved.',
    category: 'Classroom',
    gradient: 'linear-gradient(135deg, rgba(139, 157, 195, 0.3), rgba(10, 22, 40, 0.8))',
    icon: '💡',
  },
  {
    title: 'Event Coordination',
    description: 'Leading school programs and cultural events with organizational excellence.',
    category: 'Leadership',
    gradient: 'linear-gradient(135deg, rgba(212, 168, 85, 0.2), rgba(78, 205, 196, 0.2))',
    icon: '🎭',
  },
]

export default function GallerySection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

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
            Chapter 08 — Gallery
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
            Teaching{' '}
            <span className="gradient-text font-medium">Moments</span>
          </h2>
          <p className="text-lg" style={{ color: '#8b9dc3' }}>
            A visual journey through innovative teaching, student engagement, and educational impact.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.title}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                i === 0 ? 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' : 'aspect-square'
              }`}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              onHoverStart={() => setHoveredIndex(i)}
              onHoverEnd={() => setHoveredIndex(null)}
              onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
              whileHover={{ scale: 1.03 }}
            >
              {/* Background gradient */}
              <div
                className="absolute inset-0"
                style={{ background: item.gradient }}
              />

              {/* Pattern overlay */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(245, 240, 232, 0.15) 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }} />

              {/* Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  className="text-6xl md:text-7xl"
                  animate={{
                    scale: hoveredIndex === i ? 1.2 : 1,
                    opacity: hoveredIndex === i ? 0.3 : 0.15,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {item.icon}
                </motion.span>
              </div>

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(10, 22, 40, 0.9) 0%, rgba(10, 22, 40, 0.3) 50%, transparent 100%)',
                    opacity: hoveredIndex === i ? 1 : 0.7,
                    transition: 'opacity 0.3s',
                  }}
                />
                <div className="relative z-10">
                  <motion.div
                    animate={{ y: hoveredIndex === i ? 0 : 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-xs tracking-wider uppercase" style={{ color: '#4ecdc4' }}>
                      {item.category}
                    </span>
                    <h3 className="text-sm md:text-base font-medium mt-1" style={{ color: '#f5f0e8' }}>
                      {item.title}
                    </h3>
                    <AnimatePresence>
                      {hoveredIndex === i && (
                        <motion.p
                          className="text-xs mt-2 leading-relaxed"
                          style={{ color: '#8b9dc3' }}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          {item.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </div>

              {/* Border on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
                animate={{
                  borderColor: hoveredIndex === i ? 'rgba(78, 205, 196, 0.3)' : 'rgba(78, 205, 196, 0)',
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
