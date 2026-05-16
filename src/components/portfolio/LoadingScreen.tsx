'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Deterministic particle positions (avoids hydration mismatch)
const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: ((i * 37 + 13) % 100),
  y: ((i * 53 + 29) % 100),
  size: (i % 4) + 2,
  delay: (i % 5) * 0.2,
  duration: 2 + (i % 3),
}))

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'particles' | 'form' | 'reveal' | 'exit'>('particles')

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase('form'), 800)
    const timer2 = setTimeout(() => setPhase('reveal'), 1800)
    const timer3 = setTimeout(() => setPhase('exit'), 3200)
    const timer4 = setTimeout(() => onComplete(), 3800)

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        const increment = Math.random() * 8 + 2
        return Math.min(prev + increment, 100)
      })
    }, 60)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
      clearInterval(interval)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{ background: '#0a1628' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Floating particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                background: p.id % 3 === 0 ? '#4ecdc4' : p.id % 3 === 1 ? '#d4a855' : 'rgba(245, 240, 232, 0.3)',
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: phase === 'particles' ? [0, 0.8] : phase === 'form' ? [0.8, 0.4] : [0.4, 0],
                scale: phase === 'particles' ? [0, 1] : phase === 'form' ? [1, 0.6] : [0.6, 0],
                x: phase === 'form' ? (50 - p.x) * 2 : 0,
                y: phase === 'form' ? (50 - p.y) * 2 : 0,
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Central morphing blob */}
          <motion.div
            className="absolute"
            style={{
              width: 200,
              height: 200,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: phase === 'particles' ? 0 : phase === 'form' ? [0, 0.6] : phase === 'reveal' ? [0.6, 0] : 0,
              scale: phase === 'particles' ? 0 : phase === 'form' ? [0, 1.5] : phase === 'reveal' ? [1.5, 2] : 0,
            }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          >
            <div
              className="w-full h-full animate-morph"
              style={{
                background: 'radial-gradient(circle, rgba(78, 205, 196, 0.2) 0%, rgba(10, 22, 40, 0.1) 70%, transparent 100%)',
              }}
            />
          </motion.div>

          {/* Logo/Text reveal */}
          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase === 'reveal' ? [0, 1] : phase === 'particles' || phase === 'form' ? 0 : 1,
            }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              className="text-4xl md:text-5xl font-light tracking-widest mb-8"
              style={{ color: '#f5f0e8' }}
              initial={{ y: 30, opacity: 0 }}
              animate={phase === 'reveal' ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="gradient-text font-semibold">MS</span>
            </motion.div>

            {/* Progress bar */}
            <div className="w-48 h-[2px] rounded-full overflow-hidden" style={{ background: 'rgba(78, 205, 196, 0.1)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #4ecdc4, #d4a855)' }}
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            <motion.p
              className="mt-4 text-xs tracking-[0.3em] uppercase"
              style={{ color: '#8b9dc3' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'reveal' ? 0.7 : 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Loading Experience
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
