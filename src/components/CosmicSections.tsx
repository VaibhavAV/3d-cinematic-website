import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import './CosmicSections.css'

const particles = [
  [4, 12], [17, 36], [29, 8], [42, 66], [54, 21],
  [68, 46], [82, 10], [95, 57], [8, 82], [23, 59],
  [35, 94], [48, 39], [61, 85], [75, 72], [91, 31],
  [13, 48], [33, 25], [56, 57], [78, 92], [97, 88],
] as const

export function CosmicSections({ children }: { children: ReactNode }) {
  const region = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = region.current
    if (!element || !('IntersectionObserver' in window)) return

    let visible = false
    const sync = () => { element.dataset.particlesActive = String(visible && !document.hidden) }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    visibility.observe(element)
    document.addEventListener('visibilitychange', sync)

    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-cosmic-entered', '')
        reveal.unobserve(entry.target)
      }
    }, { threshold: .08 })

    const groups = element.querySelectorAll(
      '.svc-header, .about-heading, .about-values, .process-header, .faq-header, .faq-list, .contact-header'
    )
    for (const group of groups) {
      Array.from(group.children).forEach((child, index) => {
        const target = child as HTMLElement
        target.style.setProperty('--reveal-order', String(Math.min(index, 3)))
        reveal.observe(target)
      })
    }
    for (const target of element.querySelectorAll('.about-core, .contact-form, .faq-contact')) {
      reveal.observe(target)
    }

    return () => {
      visibility.disconnect()
      reveal.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <div className="cosmic-sections" ref={region}>
      <div className="cosmic-particles" aria-hidden="true">
        {particles.map(([x, y], index) => (
          <span key={index} style={{
            '--x': x + '%',
            '--y': y + '%',
            '--phase': '-' + index * 2.7 + 's',
          } as CSSProperties} />
        ))}
      </div>
      {children}
    </div>
  )
}
