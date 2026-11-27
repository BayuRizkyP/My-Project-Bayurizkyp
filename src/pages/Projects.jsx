import { useState } from 'react'
import { projects, categories } from '../data/projects'
import ProjectRow from '../components/ProjectRow'
import styles from './Projects.module.css'

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)
  const countOf = cat => (cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length)

  return (
    <div className="container">
      <header className={styles.head}>
        <h1 className={styles.title}>Work</h1>
        <p className={styles.lead}>
          Dashboards, internal tools and a few company sites, built between
          2022 and now. Most of the recent ones are for QTrust’s SeQure platform.
        </p>
      </header>

      <div className={styles.filters} role="group" aria-label="Filter by type">
        {categories.map(cat => (
          <button
            key={cat}
            className={`${styles.filter} ${active === cat ? styles.filterActive : ''}`}
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
          >
            {cat} <span className={styles.count}>{countOf(cat)}</span>
          </button>
        ))}
      </div>

      <ol className={styles.list}>
        {filtered.map((project, i) => (
          <li key={project.id}>
            <ProjectRow project={project} index={i + 1} />
          </li>
        ))}
      </ol>

      <p className={styles.more}>
        Smaller experiments live on{' '}
        <a href="https://github.com/BayuRizkyP" target="_blank" rel="noreferrer" className="link-underline">GitHub</a>.
      </p>
    </div>
  )
}
