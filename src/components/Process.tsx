import { useEffect, useRef, type CSSProperties } from 'react'
import { Compass, PenTool, CodeXml, Rocket, Sprout } from 'lucide-react'
import './Process.css'

const stages = [
  { title: 'Discover', description: "Understand the client's business, goals, audience and project requirements.", Icon: Compass },
  { title: 'Design', description: 'Transform ideas into intuitive interfaces and distinctive visual experiences.', Icon: PenTool },
  { title: 'Develop', description: 'Build scalable, responsive and reliable digital solutions.', Icon: CodeXml },
  { title: 'Launch', description: 'Test, refine and deploy the finished product.', Icon: Rocket },
  { title: 'Evolve', description: 'Continuously optimize performance and support future growth.', Icon: Sprout },
] as const

function OrbitLink() {
  return <svg className="process-link" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path pathLength="1" className="process-horizontal" d="M0 50 C28 50 20 8 50 18 S75 70 100 50" />
    <path pathLength="1" className="process-vertical" d="M50 0 C50 30 90 36 73 60 S50 80 50 100" />
  </svg>
}

export function Process() {
  const journey = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const list = journey.current
    if (!list || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-entered', 'true')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: .1 })
    for (const stage of list.children) observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  return <section id="process" className="process" aria-labelledby="process-title" tabIndex={-1}>
    <header className="process-header">
      <p className="process-eyebrow">OUR PROCESS</p>
      <h2 id="process-title">From Idea to Orbit.</h2>
      <p>A clear journey from your first idea to digital impact.</p>
    </header>
    <ol className="process-journey" ref={journey}>
      {stages.map(({ title, description, Icon }, index) => {
        const id = `process-${title.toLowerCase()}`
        return <li key={title} id={id} style={{ '--step': index } as CSSProperties}>
          {index < stages.length - 1 && <OrbitLink />}
          <a className="process-node" href={`#${id}`} aria-label={`Stage ${index + 1}: ${title}`}>
            <Icon size={27} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <div className="process-copy">
            <h3><span aria-hidden="true">0{index + 1}</span>{title}</h3>
            <p>{description}</p>
          </div>
        </li>
      })}
    </ol>
  </section>
}
