import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import './Contact.css'

const services = ['Web Development', 'App Development', 'SEO', 'Digital Marketing', 'Other']
const initialFields = { name: '', email: '', company: '', phone: '', details: '' }
type Field = keyof typeof initialFields

function ContactPlanet() {
  const id = useId()
  return <svg className="contact-planet" viewBox="0 0 420 210" width="420" height="210" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id={id + '-atmosphere'}>
        <stop stopColor="#365a9b" stopOpacity=".42" />
        <stop offset="1" stopColor="#101329" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id + '-planet'} cx=".3" cy=".24" r=".85">
        <stop stopColor="#b9f5ff" /><stop offset=".23" stopColor="#477db8" />
        <stop offset=".65" stopColor="#192747" /><stop offset=".92" stopColor="#0b1025" />
        <stop offset="1" stopColor="#776cd0" />
      </radialGradient>
    </defs>
    <ellipse cx="210" cy="105" rx="166" ry="104" fill={`url(#${id}-atmosphere)`} />
    <g transform="translate(210 105) rotate(-19)" fill="none">
      <ellipse rx="184" ry="54" stroke="#3c4a73" strokeDasharray="2 7" />
      <ellipse rx="158" ry="41" stroke="#587da8" />
      <ellipse rx="137" ry="33" stroke="#8e80d6" opacity=".65" />
      <circle r="66" fill={`url(#${id}-planet)`} stroke="#688fd0" />
      <path d="M-62-18Q0 18 62-18M-65 8Q0 44 65 8M-48 45Q0 65 48 45" stroke="#76a4df" opacity=".28" />
      <path d="M-158 0A158 41 0 0 0 158 0" stroke="#8dd9ee" />
      <path d="M-137 0A137 33 0 0 0 137 0" stroke="#a998ee" opacity=".8" />
      <circle cx="155" cy="8" r="3.5" fill="#c9f9ff" />
      <circle cx="-121" cy="26" r="2.5" fill="#b6a3ff" />
    </g>
  </svg>
}

export function Contact() {
  const section = useRef<HTMLElement>(null)
  const [fields, setFields] = useState(initialFields)
  const [selected, setSelected] = useState<string[]>([])
  const [attempted, setAttempted] = useState(false)
  const [checked, setChecked] = useState(false)

  const errors: Partial<Record<Field, string>> = {}
  if (!fields.name.trim()) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = 'Enter a valid email address.'
  if (!fields.details.trim()) errors.details = 'Tell us about your project.'

  function update(field: Field, value: string) {
    setFields(current => ({ ...current, [field]: value }))
    setChecked(false)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAttempted(true)
    const first = Object.keys(errors)[0]
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    // Delivery is intentionally unavailable until a real enquiry service is configured.
    setChecked(true)
  }

  useEffect(() => {
    const element = section.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.dataset.entered = 'true'
        observer.disconnect()
      }
    }, { threshold: .1 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const inputs = [
    { field: 'name', label: 'Full name', type: 'text', autoComplete: 'name', required: true },
    { field: 'email', label: 'Email address', type: 'email', autoComplete: 'email', required: true },
    { field: 'company', label: 'Company name', type: 'text', autoComplete: 'organization', required: false },
    { field: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', required: false },
  ] as const

  return <section id="contact" className="contact" ref={section} aria-labelledby="contact-title" tabIndex={-1}>
    <header className="contact-header">
      <p className="contact-eyebrow">START YOUR JOURNEY</p>
      <h2 id="contact-title">Let's Build Something Extraordinary.</h2>
      <p>Your next big idea deserves more than an ordinary solution.</p>
    </header>
    <div className="contact-layout">
      <div className="contact-intro">
        <ContactPlanet />
        <h3>Every great journey starts with a conversation.</h3>
        <p>Tell us what you want to create. Together, we can explore your ideas and find the right digital solution to bring them to life.</p>
        <ul><li>Personalized project consultation</li><li>Solutions tailored to your business requirements</li></ul>
      </div>
      <form className="contact-form" aria-label="Project enquiry" noValidate onSubmit={submit}>
        <div className="contact-fields">
          {inputs.map(({ field, label, type, autoComplete, required }) => <div className="contact-field" key={field}>
            <label htmlFor={`contact-${field}`}>{label} {required ? <span aria-hidden="true">*</span> : <small>(optional)</small>}</label>
            <input id={`contact-${field}`} name={field} type={type} autoComplete={autoComplete} required={required}
              value={fields[field]} onChange={event => update(field, event.target.value)}
              aria-invalid={attempted && !!errors[field]} aria-describedby={attempted && errors[field] ? `contact-${field}-error` : undefined} />
            {attempted && errors[field] && <p className="contact-error" id={`contact-${field}-error`}>{errors[field]}</p>}
          </div>)}
        </div>
        <fieldset className="contact-services">
          <legend>Services interested in <small>(optional)</small></legend>
          <div className="contact-chips">
            {services.map(service => <button type="button" key={service} aria-pressed={selected.includes(service)}
              onClick={() => { setSelected(current => current.includes(service) ? current.filter(item => item !== service) : [...current, service]); setChecked(false) }}>
              {service}
            </button>)}
          </div>
        </fieldset>
        <div className="contact-field">
          <label htmlFor="contact-details">Project details <span aria-hidden="true">*</span></label>
          <textarea id="contact-details" name="details" rows={3} required value={fields.details}
            onChange={event => update('details', event.target.value)} placeholder="Tell us about your idea..."
            aria-invalid={attempted && !!errors.details} aria-describedby={attempted && errors.details ? 'contact-details-error' : undefined} />
          {attempted && errors.details && <p className="contact-error" id="contact-details-error">{errors.details}</p>}
        </div>
        <button className="contact-submit" type="submit" disabled={checked} aria-describedby="contact-status">Start My Project <span aria-hidden="true">↗</span></button>
        <p className="contact-status" id="contact-status" role="status">{checked ? 'Details validated. Submission is not connected yet; your enquiry has not been sent.' : 'Enquiry delivery is not connected yet. The form currently validates your details only.'}</p>
      </form>
    </div>
  </section>
}
