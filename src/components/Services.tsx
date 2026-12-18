import { useEffect, useRef } from 'react'
import { ServiceIllustration } from './ServiceIllustration'
import './Services.css'

const services = [
  ['Web Development', 'Fast, scalable and immersive web experiences engineered for modern businesses.'],
  ['App Development', 'Intuitive and powerful mobile applications designed around real user needs.'],
  ['SEO', 'Improve search visibility, reach the right audience and build sustainable organic growth.'],
  ['Digital Marketing', 'Creative, data-driven strategies designed to connect brands with their audiences.'],
] as const

export function Services() {
  const grid = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!grid.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('svc-revealed')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.12 })
    for (const card of grid.current.children) observer.observe(card)
    return () => observer.disconnect()
  }, [])
  return <section id="services" className="services" aria-labelledby="services-title" tabIndex={-1}>
    <header className="svc-header">
      <p className="svc-eyebrow">OUR EXPERTISE</p>
      <h2 id="services-title">Solutions Beyond Ordinary.</h2>
      <p>Everything your business needs to thrive in the digital universe.</p>
    </header>
    <div className="svc-grid" ref={grid}>
      {services.map(([title, description], index) => <article className="svc-entry" key={title}>
        <div className="svc-panel">
          <div className="svc-stage"><ServiceIllustration index={index} /></div>
          <div className="svc-copy">
            <h3><span className="svc-number" aria-hidden="true">0{index + 1}</span>{title}</h3>
            <p>{description}</p>
          </div>
        </div>
      </article>)}
    </div>
  </section>
}
