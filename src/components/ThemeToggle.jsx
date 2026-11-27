import { useState } from 'react'
import { flushSync } from 'react-dom'
import { SunIcon, MoonIcon } from './icons'
import styles from './ThemeToggle.module.css'

const getTheme = () => document.documentElement.dataset.theme || 'light'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getTheme)

  const apply = next => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // storage unavailable (private mode) — theme still applies for this visit
    }
    setTheme(next)
  }

  const toggle = e => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!document.startViewTransition || reduceMotion) {
      apply(next)
      return
    }

    // Circular reveal expanding from the button
    const x = e.clientX || window.innerWidth - 40
    const y = e.clientY || 40
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    const transition = document.startViewTransition(() => flushSync(() => apply(next)))
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      )
    })
  }

  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      <span className={`${styles.icon} ${isDark ? styles.show : styles.hide}`}><MoonIcon /></span>
      <span className={`${styles.icon} ${isDark ? styles.hide : styles.show}`}><SunIcon /></span>
    </button>
  )
}
