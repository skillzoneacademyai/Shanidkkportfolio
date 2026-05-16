'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const aiMethods = [
  {
    icon: '🤖',
    title: 'AI-Supported Teaching',
    description: 'Integrating artificial intelligence tools to enhance lesson delivery, personalize learning paths, and provide real-time feedback to students.',
    features: ['Smart Content Generation', 'Adaptive Learning', 'Automated Assessment'],
  },
  {
    icon: '📽️',
    title: 'Projector-Based Learning',
    description: 'Using projector technology to deliver visually rich lessons, interactive presentations, and multimedia content that captures student attention.',
    features: ['Visual Presentations', 'Interactive Slides', 'Multimedia Content'],
  },
  {
    icon: '🎨',
    title: 'Creative Content Design',
    description: 'Designing engaging educational materials using Canva, PowerPoint, and poster design tools to create visually compelling learning resources.',
    features: ['Canva Designs', 'PowerPoint Slides', 'Educational Posters'],
  },
  {
    icon: '🎬',
    title: 'Video-Based Education',
    description: 'Creating and editing educational videos that bring lessons to life, making complex topics accessible and engaging for young learners.',
    features: ['Video Editing', 'Educational Films', 'Visual Storytelling'],
  },
]

export default function AITeachingSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] rounded-full blur-[200px] opacity-[0.02]"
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
            Chapter 05 — AI Teaching Methods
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
            Future-Ready{' '}
            <span className="gradient-text font-medium">Teaching</span>
          </h2>
          <p className="text-lg" style={{ color: '#8b9dc3' }}>
            Embracing technology and AI to create next-generation learning experiences that prepare students for tomorrow&apos;s world.
          </p>
        </motion.div>

        {/* Holographic cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {aiMethods.map((method, i) => (
            <motion.div
              key={method.title}
              className="group holographic rounded-2xl p-8 relative overflow-hidden cursor-default"
              initial={{ opacity: 0, y: 40, rotateX: 5 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Scan line effect */}
              <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <motion.div
                  className="absolute left-0 right-0 h-[1px]"
                  style={{ background: 'linear-gradient(90deg, transparent, #4ecdc4, transparent)' }}
                  animate={{ top: ['0%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </div>

              {/* Border glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  boxShadow: 'inset 0 0 30px rgba(78, 205, 196, 0.05), 0 0 30px rgba(78, 205, 196, 0.05)',
                }}
              />

              <div className="relative z-10">
                <span className="text-5xl mb-4 block">{method.icon}</span>
                <h3 className="text-xl font-medium mb-3" style={{ color: '#f5f0e8' }}>
                  {method.title}
                </h3>
                <p className="leading-relaxed mb-4" style={{ color: '#8b9dc3' }}>
                  {method.description}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap gap-2">
                  {method.features.map((feature) => (
                    <span
                      key={feature}
                      className="glass rounded-full px-3 py-1 text-xs"
                      style={{ color: '#4ecdc4' }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Corner holographic accent */}
              <div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{ background: '#4ecdc4' }}
              />
            </motion.div>
          ))}
        </div>

        {/* Tech stack visual */}
        <motion.div
          className="mt-16 glass rounded-2xl p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h4 className="text-sm tracking-[0.3em] uppercase mb-6" style={{ color: '#4ecdc4' }}>
            Technology Stack
          </h4>
          <div className="flex flex-wrap justify-center gap-6">
            {['Canva', 'PowerPoint', 'AI Tools', 'Projector', 'Video Editing', 'Poster Design'].map((tech, i) => (
              <motion.div
                key={tech}
                className="glass rounded-xl px-5 py-3 glow-mint"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.1 }}
              >
                <span className="text-sm" style={{ color: '#f5f0e8' }}>{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
