'use client'

import { useEffect, useRef } from 'react'

export default function ParticleCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -100, y: -100 })
  const particlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; life: number; maxLife: number; size: number }>>([])
  const isMobileRef = useRef(false)

  useEffect(() => {
    isMobileRef.current = window.innerWidth < 768
    if (isMobileRef.current) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }

      // Add particles
      for (let i = 0; i < 2; i++) {
        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 4,
          y: e.clientY + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          life: 0,
          maxLife: 30 + Math.random() * 20,
          size: Math.random() * 2 + 0.5,
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current = particlesRef.current.filter(p => p.life < p.maxLife)

      particlesRef.current.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        p.life++
        p.vx *= 0.96
        p.vy *= 0.96

        const alpha = 1 - p.life / p.maxLife
        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(0, p.size * alpha), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(78, 205, 196, ${alpha * 0.5})`
        ctx.fill()
      })

      // Draw main cursor dot
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      ctx.beginPath()
      ctx.arc(mx, my, 3, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(78, 205, 196, 0.6)'
      ctx.fill()

      // Outer ring
      ctx.beginPath()
      ctx.arc(mx, my, 12, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(78, 205, 196, 0.15)'
      ctx.lineWidth = 1
      ctx.stroke()

      animId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      style={{ cursor: 'none' }}
    />
  )
}
