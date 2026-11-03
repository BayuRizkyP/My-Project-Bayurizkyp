import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import ThemeToggle from '../ThemeToggle'
import styles from './Header.module.css'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'My Projects' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 20)
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.progress} style={{ transform: `scaleX(${progress})` }} />

      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo} onClick={close}>
          <span className={styles.logoMark}>BR</span>
          <span className={styles.logoText}>
            Bayu Rizky P<span className={styles.dot}>.</span>
          </span>
        </NavLink>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
              onClick={close}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/contact" className={styles.mobileCta} onClick={close}>
            Let's Talk →
          </NavLink>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <NavLink
            to="/contact"
            className={({ isActive }) => `${styles.cta} ${isActive ? styles.ctaActive : ''}`}
          >
            Let's Talk
          </NavLink>
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
          </button>
        </div>
      </div>
    </header>
  )
}
