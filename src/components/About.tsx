import { useEffect, useId, useRef } from 'react'
import './About.css'

const values = [
  ['Technology First', 'Modern, scalable solutions built for the future.'],
  ['Creative Innovation', 'Distinctive digital experiences that stand out.'],
  ['Business Focused', 'Technology aligned with real business goals.'],
  ['Reliable Partnership', 'Quality, transparency and care at every stage.'],
] as const

function OrbitalCore() {
  const id = useId()
  const paint = (name: string) => `url(#${id}-${name})`
  return <svg className="about-core" viewBox="-240 -160 480 320" width="480" height="320" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id={`${id}-halo`}>
        <stop stopColor="var(--orbit-halo)" stopOpacity=".44" /><stop offset=".48" stopColor="var(--orbit-halo-edge)" stopOpacity=".18" />
        <stop offset="1" stopColor="#121737" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-sphere`} cx=".32" cy=".28" r=".8">
        <stop stopColor="#f1ffff" /><stop offset=".22" stopColor="#7be7ff" /><stop offset=".53" stopColor="#4486ec" />
        <stop offset=".86" stopColor="#282760" /><stop offset="1" stopColor="#9c87f8" />
      </radialGradient>
    </defs>
    <ellipse className="about-halo" rx="218" ry="150" fill={paint('halo')} />
    <g fill="none" stroke="var(--orbit-guide)" strokeWidth=".7">
      <circle r="131" strokeDasharray="1 6" />
      <path d="M-211 0h61m300 0h61M0-151v12m0 278v12" />
    </g>
    {[-25, 25, -66].map((angle, i) => <g key={angle} transform={`rotate(${angle}) scale(${i === 2 ? 125 : 177} 50)`}>
      <circle className="about-ring" pathLength="1" r="1" fill="none" stroke={['var(--orbit-cyan)', 'var(--orbit-blue)', 'var(--orbit-violet)'][i]} strokeOpacity=".62" vectorEffect="non-scaling-stroke" />
    </g>)}
    <circle className="about-orbit" r="49" fill="none" stroke="#92deff" strokeOpacity=".55" strokeDasharray="53 6 3 8" />
    <circle className="about-sphere" r="38" fill={paint('sphere')} />
    <path d="M-37 6Q-5 28 37-8M-29-23Q9-9 22 29" stroke="#d7fbff" opacity=".45" fill="none" />
    <g transform="rotate(-25) scale(1 .283)">
      <g>
        {[0, 180].map(angle => <g key={angle} transform={`rotate(${angle}) translate(177 0) rotate(${-angle}) scale(1 3.53)`}>
          <circle r="8" fill="var(--orbit-marker-glow)" opacity=".16" /><circle r="3" fill="var(--orbit-marker)" />
        </g>)}
      </g>
    </g>
  </svg>
}

export function About() {
  const section = useRef<HTMLElement>(null)
  useEffect(() => {
    const element = section.current
    if (!element || !('IntersectionObserver' in window)) return
    let visible = false
    const sync = () => { element.dataset.active = String(visible && !document.hidden) }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) element.dataset.entered = 'true'
      sync()
    })
    observer.observe(element)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  return <section className="about" ref={section} id="about" aria-labelledby="about-title" tabIndex={-1}>
    <header className="about-heading">
      <p className="about-eyebrow">WHO WE ARE</p>
      <h2 id="about-title">Beyond Code. Beyond Ordinary.</h2>
      <p>We combine technology, creativity and strategy to build meaningful digital experiences.</p>
    </header>
    <div className="about-body">
      <OrbitalCore />
      <dl className="about-values">
        {values.map(([title, description]) => <div key={title}>
          <dt>{title}</dt><dd>{description}</dd>
        </div>)}
      </dl>
    </div>
  </section>
}
