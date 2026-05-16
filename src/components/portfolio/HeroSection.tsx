'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const floatingElements = [
  { icon: '📚', label: 'Books', x: 10, y: 20, delay: 0, size: 40 },
  { icon: '🎓', label: 'Education', x: 85, y: 15, delay: 0.5, size: 36 },
  { icon: '💡', label: 'Innovation', x: 75, y: 75, delay: 1, size: 38 },
  { icon: '🧠', label: 'Learning', x: 15, y: 70, delay: 1.5, size: 34 },
  { icon: '✏️', label: 'Teaching', x: 50, y: 10, delay: 0.3, size: 32 },
  { icon: '🔬', label: 'Science', x: 90, y: 50, delay: 0.8, size: 30 },
  { icon: '🎨', label: 'Art', x: 5, y: 45, delay: 1.2, size: 28 },
  { icon: '🤖', label: 'AI', x: 60, y: 80, delay: 0.6, size: 34 },
  { icon: '🌟', label: 'Excellence', x: 35, y: 85, delay: 1.8, size: 26 },
  { icon: '📖', label: 'Knowledge', x: 25, y: 35, delay: 2, size: 30 },
]

// Deterministic star positions (avoids hydration mismatch)
const heroStars = Array.from({ length: 50 }, (_, i) => ({
  left: ((i * 37 + 13) % 100),
  top: ((i * 53 + 29) % 100),
  width: (i % 3) + 1,
  height: (i % 3) + 1,
  color: i % 3 === 0 ? '#4ecdc4' : i % 3 === 1 ? '#d4a855' : 'rgba(245, 240, 232, 0.4)',
  duration: `${2 + (i % 4)}s`,
  delay: `${(i % 3)}s`,
}))

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const isMobileRef = useRef(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  useEffect(() => {
    isMobileRef.current = window.innerWidth < 768
  }, [])

  useEffect(() => {
    if (isMobileRef.current) return

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMousePos({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(78, 205, 196, 0.08) 0%, rgba(10, 22, 40, 0) 70%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 20% 80%, rgba(212, 168, 85, 0.04) 0%, transparent 50%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 80% 20%, rgba(78, 205, 196, 0.05) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Star particles background */}
      <div className="absolute inset-0 overflow-hidden">
        {heroStars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.width,
              height: star.height,
              background: star.color,
              '--twinkle-duration': star.duration,
              '--twinkle-delay': star.delay,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Floating educational elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingElements.map((el, i) => (
          <motion.div
            key={i}
            className="absolute select-none"
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              fontSize: el.size,
              x: mousePos.x * (i % 2 === 0 ? 15 : -15),
              y: mousePos.y * (i % 2 === 0 ? 10 : -10),
            }}
            initial={{ opacity: 0, scale: 0, y: 50 }}
            animate={{ opacity: 0.4, scale: 1, y: 0 }}
            transition={{
              duration: 1.2,
              delay: el.delay + 2,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            <span
              className="animate-float-slow"
              style={{ animationDelay: `${i * 0.5}s`, animationDuration: `${6 + i % 3}s` }}
            >
              {el.icon}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ y, opacity, scale }}
      >
        {/* Chapter indicator */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: '#4ecdc4' }}>
            Chapter 01 — Introduction
          </span>
        </motion.div>

        {/* Teacher photo */}
        <motion.div
          className="mx-auto mb-10 relative"
          style={{ width: 180, height: 180 }}
          initial={{ opacity: 0, scale: 0.5, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 3.3, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="absolute inset-0 rounded-full animate-pulse-glow" style={{ background: 'rgba(78, 205, 196, 0.1)' }} />
          <div
            className="w-full h-full rounded-full overflow-hidden border-2 animate-morph"
            style={{ borderColor: 'rgba(78, 205, 196, 0.3)' }}
          >
            <img
              src="/teacher-photo.png"
              alt="Muhammed Shanid KK - Primary School Educator"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative ring */}
          <motion.div
            className="absolute -inset-3 rounded-full border"
            style={{ borderColor: 'rgba(78, 205, 196, 0.15)' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-light mb-4 tracking-tight"
          style={{ color: '#f5f0e8' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.6, ease: [0.23, 1, 0.32, 1] }}
        >
          Muhammed{' '}
          <span className="font-semibold gradient-text">Shanid</span>{' '}
          KK
        </motion.h1>

        {/* Title */}
        <motion.p
          className="text-lg md:text-xl tracking-[0.2em] uppercase mb-8"
          style={{ color: '#8b9dc3' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.9, ease: [0.23, 1, 0.32, 1] }}
        >
          Primary School Educator
        </motion.p>

        {/* Headline */}
        <motion.h2
          className="text-2xl md:text-4xl lg:text-5xl font-light leading-tight max-w-3xl mx-auto mb-12"
          style={{ color: '#f5f0e8' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 4.1, ease: [0.23, 1, 0.32, 1] }}
        >
          Transforming Young Minds
          <br />
          <span className="gradient-text font-medium">Through Innovation</span>
        </motion.h2>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: '#8b9dc3' }}>
            Scroll to Explore
          </span>
          <motion.div
            className="w-[1px] h-12"
            style={{ background: 'linear-gradient(to bottom, #4ecdc4, transparent)' }}
            animate={{ scaleY: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
