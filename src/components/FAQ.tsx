import { useId, useState } from 'react'
import './FAQ.css'

const questions = [
  ['What services does Root Galaxy offer?', 'We offer web development, app development, SEO and digital marketing to help businesses build and grow their digital presence.'],
  ['How long does a project take?', 'Timelines depend on the scope, complexity and feedback required. We discuss the schedule during discovery and agree on project milestones before work begins.'],
  ['How much does a project cost?', 'Pricing depends on your requirements, features and scope. Share your project goals so we can discuss an estimate tailored to your needs.'],
  ['Will my website be mobile-friendly?', 'Responsive design is part of our approach. We design layouts to adapt to mobile, tablet and desktop screens and consider usability across devices.'],
  ['Do you provide ongoing support?', 'We can discuss maintenance, updates and ongoing support as part of your project. The scope and terms depend on your needs and the agreed plan.'],
  ['How do I get started?', 'Start by sharing your idea, goals and any requirements you already have. We can then discuss the scope and the next steps for your project.'],
] as const

export function FAQ() {
  const [expanded, setExpanded] = useState<number | null>(0)
  const uid = useId()

  return <section id="faq" className="faq" aria-labelledby="faq-title">
    <header className="faq-header">
      <p className="faq-eyebrow">FREQUENTLY ASKED</p>
      <h2 id="faq-title">Curiosity Meets Clarity.</h2>
      <p>Everything you need to know before we begin our journey.</p>
    </header>
    <div className="faq-list">
      {questions.map(([question, answer], index) => {
        const open = expanded === index
        const trigger = `${uid}-question-${index}`
        const panel = `${uid}-answer-${index}`
        return <div className="faq-item" data-open={open} key={question}>
          <h3>
            <button type="button" id={trigger} aria-expanded={open} aria-controls={panel}
              onClick={() => setExpanded(current => current === index ? null : index)}>
              <span className="faq-number" aria-hidden="true">0{index + 1}</span>
              <span>{question}</span>
              <span className="faq-indicator" aria-hidden="true" />
            </button>
          </h3>
          <div className="faq-answer" id={panel} aria-labelledby={trigger} aria-hidden={!open} role="region" inert={!open}>
            <div className="faq-answer-inner"><p>{answer}</p></div>
          </div>
        </div>
      })}
    </div>

    <p className="faq-contact">Still have questions? <a href="#contact" className="text-[#a2e2ed] underline underline-offset-4">Let's talk.</a></p>
  </section>
}
