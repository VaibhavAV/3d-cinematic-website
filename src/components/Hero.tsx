export const Hero = () => (
  <section id="home" className="hero" aria-labelledby="hero-title">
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
        <img src="/images/galaxy.svg" alt="" width="1000" height="1000" fetchPriority="high" />
      </div>
    </div>
    <div className="hero-cue animate-float" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 9l7 7 7-7" />
      </svg>
    </div>
  </section>
)
