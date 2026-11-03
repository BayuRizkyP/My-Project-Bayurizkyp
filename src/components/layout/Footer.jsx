import { NavLink } from 'react-router-dom'
import { ArrowIcon } from '../icons'
import { socialLinks } from '../../data/socials'
import styles from './Footer.module.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'My Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.ctaBlock}>
          <h2 className={styles.ctaTitle}>
            Have an idea? <span className="gradient-text">Let's build it.</span>
          </h2>
          <NavLink to="/contact" className={styles.ctaBtn}>
            Start a conversation <ArrowIcon />
          </NavLink>
        </div>

        <div className={styles.row}>
          <div className={styles.left}>
            <NavLink to="/" className={styles.logo}>
              Bayu Rizky Prayinusa<span className={styles.dot}>.dev</span>
            </NavLink>
            <p className={styles.tagline}>Building websites that make an impact.</p>
          </div>

          <nav className={styles.nav}>
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} className={styles.link}>{label}</NavLink>
            ))}
          </nav>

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
        </div>

        <div className={styles.bottom}>
          <p>© {year} Bayu Rizky Prayinusa. All rights reserved</p>
          <button className={styles.top} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
