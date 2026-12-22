import { useEffect, useRef, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import './Navbar.css'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Process', href: '#process' },
]

type Theme = 'dark' | 'light'

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  const [active, setActive] = useState('#home')
  const [compact, setCompact] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('root-galaxy-theme', theme) } catch { /* Storage may be unavailable. */ }
  }, [theme])

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')]
    let frame = 0
    let sectionTops: number[] = []
    let marker = 0
    let previousCompact = false
    let previousActive = '#home'

    const update = () => {
      frame = 0
      const scrollY = window.scrollY
      const compact = scrollY > 48
      const index = sectionTops.findLastIndex(top => top <= scrollY + marker)
      const active = index >= 0 ? '#' + sections[index].id : '#home'

      if (compact !== previousCompact) {
        previousCompact = compact
        setCompact(compact)
      }
      if (active !== previousActive) {
        previousActive = active
        setActive(active)
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const measure = () => {
      const scrollY = window.scrollY
      marker = Math.min(window.innerHeight * .35, 240)
      sectionTops = sections.map(section => section.getBoundingClientRect().top + scrollY)
      schedule()
    }
    const resizeObserver = new ResizeObserver(measure)
    const main = document.querySelector('main')
    if (main) resizeObserver.observe(main)
    sections.forEach(section => resizeObserver.observe(section))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    measure()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const dialog = menu.current
    if (!dialog) return
    dialog.showModal()
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => { if (desktop.matches) dialog.close() }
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
    <nav className="floating-nav" data-compact={compact} aria-label="Primary navigation">
      <div className="floating-nav-inner">
        <a className="nav-brand" href="#home">
          <span className="nav-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="8" y1="12" x2="16" y2="12" />
              <path d="M12 6v6l4 2" />
            </svg>
          </span>
          <span>Root Galaxy</span>
        </a>
        <div className="nav-links">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} aria-current={active === link.href ? 'location' : undefined}>
              {link.name}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button type="button" className="nav-theme" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} >
            <Sun className="nav-sun" size={18} aria-hidden="true" />
            <Moon className="nav-moon" size={18} aria-hidden="true" />
          </button>
          <a href="#contact" className="nav-quote">Get a Quote</a>
          <button type="button" className="nav-menu-button" onClick={() => setIsMenuOpen(true)}
            aria-controls={isMenuOpen ? 'mobile-menu' : undefined} aria-haspopup="dialog"
            aria-expanded={isMenuOpen} aria-label="Open navigation menu">
            <Menu size={21} aria-hidden="true" />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <dialog id="mobile-menu" ref={menu} onClose={() => setIsMenuOpen(false)} className="nav-dialog" aria-label="Mobile navigation">
          <div className="nav-dialog-content">
            <button type="button" className="nav-close" onClick={() => menu.current?.close()} aria-label="Close navigation menu">
              <X size={24} aria-hidden="true" />
            </button>
            <nav id="mobile-nav" aria-label="Mobile links">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} onClick={() => menu.current?.close()}
                  aria-current={active === link.href ? 'location' : undefined}>{link.name}</a>
              ))}
            </nav>
            <a href="#contact" className="nav-quote" onClick={() => menu.current?.close()}>Get a Quote</a>
          </div>
        </dialog>
      )}
    </nav>
  )
}
