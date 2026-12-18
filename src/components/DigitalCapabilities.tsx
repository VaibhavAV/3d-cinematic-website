import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import './DigitalCapabilities.css'

const capabilities = ['Web Development', 'App Development', 'SEO', 'Digital Marketing']

export function DigitalCapabilities() {
  const section = useRef<HTMLElement>(null)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let inView = false
    const update = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })
    observer.observe(section.current!)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <section ref={section} className="capabilities" aria-labelledby="capabilities-title">
      <header>
        <h2 id="capabilities-title">BUILT FOR THE DIGITAL UNIVERSE</h2>
        <button type="button" aria-label={paused ? 'Resume ticker' : 'Pause ticker'}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </header>
      <div className="cap-window">
        <div className="cap-track" data-resting={paused || !visible}>
          {[0, 1, 2, 3].map(copy => (
            <ul key={copy} aria-hidden={copy > 0 || undefined}>
              {capabilities.map(name => <li key={name}>{name}<i aria-hidden="true">✦</i></li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
