import { socialLinks } from '../../data/socials'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.note}>
          Made with React and Vite. Source on{' '}
          <a href="https://github.com/BayuRizkyP" target="_blank" rel="noreferrer" className="link-underline">GitHub</a>.
        </p>

        <ul className={styles.links}>
          {socialLinks.map(({ href, label, external }) => (
            <li key={label}>
              <a href={href} className="link-underline" {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <p className="meta">© {year} · Bekasi, Indonesia</p>
      </div>
    </footer>
  )
}
