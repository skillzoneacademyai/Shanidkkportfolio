'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lenis from '@studio-freight/lenis'

import LoadingScreen from '@/components/portfolio/LoadingScreen'
import ParticleCursor from '@/components/portfolio/ParticleCursor'
import ParticleBackground from '@/components/portfolio/ParticleBackground'
import ScrollProgress from '@/components/portfolio/ScrollProgress'
import HeroSection from '@/components/portfolio/HeroSection'
import AboutSection from '@/components/portfolio/AboutSection'
import PhilosophySection from '@/components/portfolio/PhilosophySection'
import SkillsSection from '@/components/portfolio/SkillsSection'
import AITeachingSection from '@/components/portfolio/AITeachingSection'
import CertificationsSection from '@/components/portfolio/CertificationsSection'
import AchievementsSection from '@/components/portfolio/AchievementsSection'
import GallerySection from '@/components/portfolio/GallerySection'
import CountersSection from '@/components/portfolio/CountersSection'
import LanguagesSection from '@/components/portfolio/LanguagesSection'
import ResumeSection from '@/components/portfolio/ResumeSection'
import ContactButtons from '@/components/portfolio/ContactButtons'
import Footer from '@/components/portfolio/Footer'

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)

  const handleLoadingComplete = useCallback(() => {
    setLoadingComplete(true)
    setTimeout(() => setShowContent(true), 300)
  }, [])

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (!showContent) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [showContent])

  // Copy CV to public for download
  useEffect(() => {
    // The CV is already in the upload folder, we reference it directly
  }, [])

  return (
    <>
      {/* Loading screen */}
      {!loadingComplete && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Particle cursor */}
      <ParticleCursor />

      {/* Background particles */}
      <ParticleBackground />

      {/* Main content */}
      <AnimatePresence>
        {showContent && (
          <motion.main
            className="relative z-10 min-h-screen flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            style={{ background: '#0a1628' }}
          >
            {/* Scroll progress */}
            <ScrollProgress />

            {/* Navigation dots (side) */}
            <NavigationDots />

            {/* Hero */}
            <HeroSection />

            {/* Chapter dividers and sections */}
            <div className="chapter-divider" />

            <AboutSection />

            <div className="chapter-divider" />

            <PhilosophySection />

            <div className="chapter-divider" />

            <SkillsSection />

            <div className="chapter-divider" />

            <AITeachingSection />

            <div className="chapter-divider" />

            <CertificationsSection />

            <div className="chapter-divider" />

            <AchievementsSection />

            <div className="chapter-divider" />

            <GallerySection />

            <div className="chapter-divider" />

            <CountersSection />

            <div className="chapter-divider" />

            <LanguagesSection />

            <div className="chapter-divider" />

            <ResumeSection />

            {/* Footer */}
            <div className="mt-auto">
              <Footer />
            </div>

            {/* Contact floating buttons */}
            <ContactButtons />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  )
}

function NavigationDots() {
  const [activeSection, setActiveSection] = useState(0)

  const sections = [
    'Hero',
    'About',
    'Philosophy',
    'Skills',
    'AI Teaching',
    'Certifications',
    'Achievements',
    'Gallery',
    'Counters',
    'Languages',
    'Resume',
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight - windowHeight
      const progress = scrollPosition / docHeight
      const sectionIndex = Math.min(
        Math.floor(progress * sections.length),
        sections.length - 1
      )
      setActiveSection(sectionIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sections.length])

  const scrollToSection = (index: number) => {
    const windowHeight = window.innerHeight
    const docHeight = document.documentElement.scrollHeight - windowHeight
    const targetScroll = (index / sections.length) * docHeight
    window.scrollTo({ top: targetScroll, behavior: 'smooth' })
  }

  return (
    <div className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-[80] hidden md:flex flex-col gap-2">
      {sections.map((section, i) => (
        <button
          key={section}
          onClick={() => scrollToSection(i)}
          className="group relative flex items-center justify-end"
          title={section}
        >
          {/* Label tooltip */}
          <span
            className="absolute right-6 text-xs tracking-wider uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{ color: '#8b9dc3' }}
          >
            {section}
          </span>

          {/* Dot */}
          <div
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              background: i === activeSection ? '#4ecdc4' : 'rgba(139, 157, 195, 0.3)',
              boxShadow: i === activeSection ? '0 0 8px rgba(78, 205, 196, 0.5)' : 'none',
              transform: i === activeSection ? 'scale(1.5)' : 'scale(1)',
            }}
          />
        </button>
      ))}
    </div>
  )
}
