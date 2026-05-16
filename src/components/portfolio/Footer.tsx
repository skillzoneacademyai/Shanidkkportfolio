'use client'

export default function Footer() {
  return (
    <footer className="relative py-12 text-center" style={{ background: 'rgba(6, 14, 26, 0.8)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Divider */}
        <div className="chapter-divider mb-8" />

        <div className="mb-6">
          <span className="text-2xl font-light gradient-text">MS</span>
        </div>

        <p className="text-sm mb-2" style={{ color: '#8b9dc3' }}>
          Muhammed Shanid KK — Primary School Educator
        </p>

        <p className="text-xs" style={{ color: 'rgba(139, 157, 195, 0.5)' }}>
          Transforming Young Minds Through Innovation
        </p>

        <div className="mt-6 flex justify-center gap-6">
          <a
            href="mailto:shanidkk@example.com"
            className="text-xs tracking-wider uppercase transition-colors duration-300 hover:text-mint"
            style={{ color: '#8b9dc3' }}
          >
            Email
          </a>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-wider uppercase transition-colors duration-300 hover:text-mint"
            style={{ color: '#8b9dc3' }}
          >
            WhatsApp
          </a>
        </div>

        <p className="mt-8 text-xs" style={{ color: 'rgba(139, 157, 195, 0.3)' }}>
          © {new Date().getFullYear()} Muhammed Shanid KK. Crafted with passion for education.
        </p>
      </div>
    </footer>
  )
}
