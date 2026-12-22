import { useEffect, useRef } from 'react'

const galaxyPoster = '/assets/galaxy/root-galaxy-poster.webp'
const darkStaticPoster = '/assets/galaxy/root-galaxy-dark-static.webp'
const lightPoster = '/assets/galaxy/root-galaxy-pastel-poster.webp'
const lightVideo = '/assets/galaxy/root-galaxy-pastel.mp4'
const staticArtworkQuery = '(max-width: 768px), (hover: none) and (pointer: coarse), (prefers-reduced-motion: reduce)'

export function Hero() {
  const hero = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const darkArtwork = useRef<HTMLImageElement>(null)
  const lightArtwork = useRef<HTMLImageElement>(null)
  const initialLight = document.documentElement.dataset.theme === 'light'
  const initialStatic = window.matchMedia(staticArtworkQuery).matches

  useEffect(() => {
    const element = hero.current
    const media = video.current
    const artwork = media?.parentElement
    const darkImage = darkArtwork.current
    const lightImage = lightArtwork.current
    if (!element || !media || !artwork || !darkImage || !lightImage || !('IntersectionObserver' in window)) return

    const staticArtwork = window.matchMedia(staticArtworkQuery)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cinematic = window.matchMedia('(min-width: 769px) and (min-height: 651px)')
    const scrollTimeline = CSS.supports('animation-timeline', 'scroll(root block)')
    const root = document.documentElement
    let lightMode = root.dataset.theme === 'light'
    let visible = false
    let finished = false
    let copyHidden = false
    let frame = 0

    const unloadVideo = () => {
      media.pause()
      delete media.dataset.ready
      if (!media.hasChildNodes()) return
      media.replaceChildren()
      media.load()
    }

    const syncMotion = () => {
      const active = visible && !finished && !document.hidden
      const motion = active ? 'active' : 'paused'
      if (element.dataset.motion !== motion) element.dataset.motion = motion

      if (staticArtwork.matches) {
        unloadVideo()
        return
      }
      if (!active) {
        media.pause()
        return
      }

      if (!media.hasChildNodes()) {
        const sources = lightMode
          ? [{ src: lightVideo, type: 'video/mp4' }]
          : [
              { src: '/assets/galaxy/root-galaxy-v3.webm', type: 'video/webm' },
              { src: '/assets/galaxy/root-galaxy-v3.mp4', type: 'video/mp4' },
            ]
        for (const { src, type } of sources) {
          const source = document.createElement('source')
          source.src = src
          source.type = type
          media.append(source)
        }
        media.load()
      }
      if (!media.paused) return
      void media.play().catch(() => {
        // A blocked or unsupported video leaves the poster visible.
      })
    }
    const onPlaying = () => {
      if (!visible || finished || document.hidden || staticArtwork.matches) {
        media.pause()
        return
      }
      media.dataset.ready = 'true'
    }
    const onError = () => { delete media.dataset.ready }

    const updateScroll = () => {
      frame = 0
      const animated = scrollTimeline && !reducedMotion.matches
      const travel = window.innerHeight * (cinematic.matches ? 1.3 : .9)
      const scrollY = window.scrollY
      const nextHidden = animated && scrollY >= travel * .25
      const nextFinished = animated && scrollY >= travel
      if (nextHidden !== copyHidden) {
        copyHidden = nextHidden
        element.dataset.copyHidden = String(copyHidden)
      }
      if (nextFinished !== finished) {
        finished = nextFinished
        syncMotion()
      }
    }
    const scheduleScroll = () => { if (!frame) frame = requestAnimationFrame(updateScroll) }
    const syncTheme = () => {
      const nextLightMode = root.dataset.theme === 'light'
      if (lightMode !== nextLightMode) {
        unloadVideo()
        lightMode = nextLightMode
      }

      // Desktop preloads the small alternate poster for an immediate theme switch.
      // Static devices request only their current poster until the theme is changed.
      if ((!lightMode || !staticArtwork.matches) && !darkImage.hasAttribute('src')) {
        darkImage.src = darkStaticPoster
      }
      if ((lightMode || !staticArtwork.matches) && !lightImage.hasAttribute('src')) {
        lightImage.src = lightPoster
      }

      const videoPoster = lightMode ? lightPoster : galaxyPoster
      if (media.getAttribute('poster') !== videoPoster) media.poster = videoPoster
      media.width = lightMode ? 1200 : 1920
      media.height = lightMode ? 800 : 1280
      syncMotion()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncMotion()
    })
    const themeObserver = new MutationObserver(syncTheme)
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    observer.observe(artwork)
    staticArtwork.addEventListener('change', syncTheme)
    reducedMotion.addEventListener('change', scheduleScroll)
    cinematic.addEventListener('change', scheduleScroll)
    window.addEventListener('scroll', scheduleScroll, { passive: true })
    window.addEventListener('resize', scheduleScroll)
    document.addEventListener('visibilitychange', syncMotion)
    media.addEventListener('playing', onPlaying)
    media.addEventListener('error', onError)
    updateScroll()
    syncTheme()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      themeObserver.disconnect()
      staticArtwork.removeEventListener('change', syncTheme)
      reducedMotion.removeEventListener('change', scheduleScroll)
      cinematic.removeEventListener('change', scheduleScroll)
      window.removeEventListener('scroll', scheduleScroll)
      window.removeEventListener('resize', scheduleScroll)
      document.removeEventListener('visibilitychange', syncMotion)
      media.removeEventListener('playing', onPlaying)
      media.removeEventListener('error', onError)
      unloadVideo()
    }
  }, [])

  return (
    <section ref={hero} id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-scene">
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
            <div className="hero-galaxy-motion">
              <img
                ref={darkArtwork}
                className="hero-poster--dark"
                src={!initialLight || !initialStatic ? darkStaticPoster : undefined}
                alt=""
                width="960"
                height="640"
                fetchPriority={initialLight ? 'low' : 'high'}
              />
              <img
                ref={lightArtwork}
                className="hero-poster--light"
                src={initialLight || !initialStatic ? lightPoster : undefined}
                alt=""
                width="1200"
                height="800"
                fetchPriority={initialLight ? 'high' : 'low'}
              />
              <video ref={video} poster={initialLight ? lightPoster : galaxyPoster} width={initialLight ? 1200 : 1920} height={initialLight ? 800 : 1280} muted autoPlay loop playsInline preload="none" />
            </div>
          </div>
        </div>
        <div className="hero-foreground" aria-hidden="true">
          <div className="hero-stars hero-stars--far">
            <span /><span /><span /><span />
          </div>
          <div className="hero-stars hero-stars--near">
            <span /><span /><span /><span />
          </div>
        </div>
        <div className="hero-cue" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 9l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}
