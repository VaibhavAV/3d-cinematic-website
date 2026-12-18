import React, { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Process', href: '#process' },
]

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return
    const dialog = menu.current
    if (!dialog) return
    dialog.showModal()
    const desktop = window.matchMedia('(min-width: 640px)')
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [isMenuOpen])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-[rgba(5,5,19,0.8)] border-b border-[var(--cosmic-border)]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 sm:py-6 lg:py-8">
        <div className="flex items-center justify-between flex-col sm:flex-row gap-4 sm:gap-0">
          {/* Brand Mark */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg bg-[var(--cosmic-primary)] flex items-center justify-center"
              aria-label="Root Galaxy"
            >
              <svg
                className="w-5 h-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="8" y1="12" x2="16" y2="12" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <span className="text-xl font-display font-bold tracking-tighter text-[var(--cosmic-fg)]">
              Root Galaxy
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className={`relative text-[var(--cosmic-secondary)] hover:text-[var(--cosmic-primary)] transition-colors font-medium`}
                aria-label={`Navigate to ${link.name}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA & Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center rounded-md bg-[var(--cosmic-primary)] px-4 py-2 text-xs font-medium text-[var(--cosmic-bg)] hover:bg-opacity-90 transition-colors"
              aria-label="Get a Quote"
            >
              Get a Quote
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="sm:hidden p-2 rounded-md hover:bg-[var(--cosmic-card)] transition-colors"
              aria-controls={isMenuOpen ? "mobile-menu" : undefined} aria-haspopup="dialog"
              aria-expanded={isMenuOpen}
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6 text-[var(--cosmic-fg)]" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <dialog
            id="mobile-menu" ref={menu} onClose={() => setIsMenuOpen(false)} className="fixed inset-0 m-0 h-[100dvh] w-full max-h-none max-w-none overflow-y-auto bg-[rgba(5,5,19,0.9)] text-[var(--cosmic-fg)] border-0 p-0 backdrop:bg-[rgba(5,5,19,0.8)]"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col items-center gap-8 pt-20 pb-8">
            <button
              onClick={() => menu.current?.close()}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <nav id="mobile-nav" className="flex flex-col gap-6 text-[var(--cosmic-fg)]">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href} onClick={() => menu.current?.close()}
                  className="text-2xl font-display font-medium hover:text-[var(--cosmic-primary)] transition-colors"
                  aria-label={`Navigate to ${link.name}`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="mt-8 pt-8 border-t border-[var(--cosmic-border)] flex flex-col gap-4">
              <a
                href="#contact" onClick={() => menu.current?.close()}
                className="inline-flex items-center rounded-md bg-[var(--cosmic-primary)] px-6 py-2.5 text-sm font-medium text-[var(--cosmic-bg)] hover:bg-opacity-90 transition-colors"
                aria-label="Get a Quote"
              >
                Get a Quote
              </a>
            </div>
          </div>
          </dialog>
        )}
      </div>
    </nav>
  )
}