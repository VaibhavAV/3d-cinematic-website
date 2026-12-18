import { useEffect, useRef } from 'react'

export function Hero() {
  const hero = useRef<HTMLElement>(null)
  useEffect(() => {
    const element = hero.current
    if (!element || !('IntersectionObserver' in window)) return
    let visible = false
    const sync = () => {
      element.dataset.motion = visible && !document.hidden ? 'active' : 'paused'
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(element)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
  <section ref={hero} id="home" className="hero" aria-labelledby="hero-title">
    <div className="hero-grid grid items-center max-w-7xl mx-auto px-6">
      <div className="hero-copy">
        <p className="text-cyan-300 text-xs tracking-widest font-medium">
          YOUR DIGITAL EVOLUTION STARTS HERE
        </p>
        <h1 id="hero-title" className="font-display font-bold">
          Rooted in Technology.<br />
          <span>Built for the Future.</span>
        </h1>
        <p className="text-slate-300 max-w-md sm:text-lg">
          Engineering digital experiences that take your business beyond ordinary.
        </p>
        <div className="hero-actions flex gap-3" role="group" aria-label="Primary actions">
          <a
            href="#contact"
            className="rounded-full bg-[var(--cosmic-primary)] px-6 py-2.5 text-sm font-medium text-[var(--cosmic-bg)] hover:opacity-90 transition-opacity"
          >
            Get a Quote
          </a>
          <a
            href="#services"
            className="rounded-full border-2 border-[var(--cosmic-primary)] px-6 py-2.5 text-sm font-medium text-[var(--cosmic-primary)] hover:bg-[var(--cosmic-primary)] hover:text-[var(--cosmic-bg)] transition-colors"
          >
            Explore Services
          </a>
        </div>
      </div>
      <div className="hero-sky" aria-hidden="true">
        <picture>
          <source type="image/webp"
            srcSet="/images/galaxy-480.webp 480w, /images/galaxy-800.webp 800w, /images/galaxy-1200.webp 1200w, /images/galaxy-1536.webp 1536w"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 768px" />
          <img src="/images/galaxy-master.png.png" alt="" width="1536" height="1024" fetchPriority="high" />
        </picture>
      </div>
    </div>
    <div className="hero-cue animate-float" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 9l7 7 7-7" />
      </svg>
    </div>
  </section>
)
}
