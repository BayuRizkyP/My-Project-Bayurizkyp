import { useEffect, useRef } from 'react'
import styles from './ProjectRow.module.css'

export default function ProjectRow({ project: p, index }) {
  const num = String(index).padStart(2, '0')
  const videoRef = useRef(null)

  // Demo video autoplays while visible on screen; projects without one keep the screenshot.
  useEffect(() => {
    const v = videoRef.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.4 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [p.video])

  return (
    <article className={styles.row}>
      <a href={p.url} target="_blank" rel="noopener noreferrer" className={styles.thumb} tabIndex={-1} aria-hidden="true">
        {p.video ? (
          <video ref={videoRef} src={p.video} poster={p.images} muted loop playsInline preload="metadata" />
        ) : (
          <img src={p.images} alt="" loading="lazy" />
        )}
        {p.video && <span className={`meta ${styles.badge}`}>▶ Demo</span>}
      </a>

      <div className={styles.body}>
        <p className="meta">
          {num} · {p.category}{p.context ? ` · ${p.context}` : ''}
        </p>
        <h3 className={styles.title}>
          <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title} <span aria-hidden="true">↗</span></a>
        </h3>
        <p className={styles.desc}>{p.desc}</p>
        {p.role && <p className={styles.role}><span className="meta">My part</span> {p.role}</p>}
        <p className={`meta ${styles.tags}`}>{p.tags.join(' / ')}</p>
      </div>
    </article>
  )
}
