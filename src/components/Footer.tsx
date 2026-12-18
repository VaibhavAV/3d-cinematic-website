import { ArrowUp, ArrowUpRight } from 'lucide-react'
import './Footer.css'

const quickLinks = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['About', '#about'],
  ['Process', '#process'],
  ['FAQ', '#faq'],
  ['Contact', '#contact'],
] as const
const services = ['Web Development', 'App Development', 'SEO', 'Digital Marketing']

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#home" className="footer-brand-link">
            <span className="footer-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="8" y1="12" x2="16" y2="12" />
                <path d="M12 6v6l4 2" />
              </svg>
            </span>
            Root Galaxy
          </a>
          <p className="footer-tagline">Rooted in Technology.<br />Built for the Future.</p>
          <p>We build digital experiences through web and app development, SEO and digital marketing.</p>
        </div>
        <nav aria-label="Footer quick links">
          <h2>Quick Links</h2>
          <ul>{quickLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <nav aria-label="Footer services">
          <h2>Services</h2>
          <ul>{services.map(service => <li key={service}><a href="#services">{service}</a></li>)}</ul>
        </nav>
        <div className="footer-connect">
          <h2>Connect</h2>
          <p>Let's build something extraordinary.</p>
          <a className="footer-quote" href="#contact">Get a Quote <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Root Galaxy. All rights reserved.</p>
        <a className="footer-top" href="#home">Back to Top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>
}
