import { useState } from 'react'
import Reveal from '../components/Reveal'
import { MailIcon } from '../components/icons'
import { socialLinks } from '../data/socials'
import styles from './Contact.module.css'

const EMAIL = 'bayurizkyprayinusa@gmail.com'

const contactItems = [
  {
    icon: <MailIcon />,
    content: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.22 1.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.36 6.36l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    content: <span>+62 896-3783-7726</span>,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    content: <span>Bekasi, Indonesia</span>,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    content: <span>Available for freelance &amp; full-time</span>,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  // No backend: hand the message to the visitor's email client
  const handleSubmit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.grid}>

          {/* Left: Info */}
          <Reveal className={styles.infoSide}>
            <p className={styles.eyebrow}>GET IN TOUCH</p>
            <h1 className={styles.title}>
              Let's work <span className="gradient-text">together</span>
            </h1>
            <p className={styles.sub}>
              Have a project in mind or just want to say hi?
              I'd love to hear from you!
            </p>

            <ul className={styles.contactList}>
              {contactItems.map((item, i) => (
                <li key={i}>
                  <span className={styles.contactIcon}>{item.icon}</span>
                  {item.content}
                </li>
              ))}
            </ul>

            <div className={styles.socials}>
              {socialLinks.map(({ href, label, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  className={styles.social}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Right: Form */}
          <Reveal className={styles.formSide} delay={120}>
            {sent ? (
              <div className={styles.success}>
                <span className={styles.successIcon}>✉️</span>
                <h3>Almost there!</h3>
                <p>Your email app should open with the message ready — just hit send. Thanks for reaching out!</p>
                <button className={styles.resetBtn} onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}>
                  Write Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="name">Your Name</label>
                    <input id="name" type="text" name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" placeholder="your.email@example.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={7} placeholder="Tell me about your project..." value={form.message} onChange={handleChange} required />
                </div>
                <button type="submit" className={styles.submitBtn}>
                  Send Message →
                </button>
              </form>
            )}
          </Reveal>

        </div>
      </div>
    </div>
  )
}
