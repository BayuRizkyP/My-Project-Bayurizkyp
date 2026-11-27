import { useState } from 'react'
import { socialLinks } from '../data/socials'
import styles from './Contact.module.css'

const EMAIL = 'bayurizkyprayinusa@gmail.com'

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
    <div className="container">
      <div className={styles.grid}>
        <section>
          <h1 className={styles.title}>Contact</h1>
          <p className={styles.lead}>
            Open to full-time roles and freelance work. Email is the quickest
            way to reach me.
          </p>

          <dl className={styles.details}>
            <div>
              <dt className="meta">Email</dt>
              <dd><a href={`mailto:${EMAIL}`} className="link-underline">{EMAIL}</a></dd>
            </div>
            <div>
              <dt className="meta">Phone</dt>
              <dd>+62 896-3783-7726</dd>
            </div>
            <div>
              <dt className="meta">Based in</dt>
              <dd>Bekasi, Indonesia</dd>
            </div>
            <div>
              <dt className="meta">Elsewhere</dt>
              <dd className={styles.socials}>
                {socialLinks.filter(s => s.external).map(({ href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="link-underline">{label}</a>
                ))}
              </dd>
            </div>
          </dl>
        </section>

        <section className={styles.formSide}>
          {sent ? (
            <div className={styles.success}>
              <p>Your email app should have opened with the message filled in. Just hit send.</p>
              <button className={styles.textBtn} onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}>
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <label className={styles.field}>
                <span className="meta">Name</span>
                <input type="text" name="name" value={form.name} onChange={handleChange} required />
              </label>
              <label className={styles.field}>
                <span className="meta">Email</span>
                <input type="email" name="email" value={form.email} onChange={handleChange} required />
              </label>
              <label className={styles.field}>
                <span className="meta">Message</span>
                <textarea name="message" rows={6} value={form.message} onChange={handleChange} required />
              </label>
              <button type="submit" className={styles.submit}>Open in email app →</button>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}
