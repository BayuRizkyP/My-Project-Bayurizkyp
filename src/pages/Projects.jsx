import { useState } from 'react'
import Reveal from '../components/Reveal'
import useReveal from '../hooks/useReveal'
import { ArrowIcon, GithubIcon } from '../components/icons'
import { projects, categories } from '../data/projects'
import styles from './Projects.module.css'
import poto2 from '../assets/poto2.png'

const orbitBadges = [
  { label: '⚛️ React', className: styles.orbit1 },
  { label: '🟢 Node.js', className: styles.orbit2 },
  { label: '🐘 PHP', className: styles.orbit3 },
  { label: '🐬 PostgreSQL', className: styles.orbit4 },
]

function HeroPhoto() {
  // 3D tilt that follows the cursor
  const handleMove = e => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    e.currentTarget.style.setProperty('--rx', `${-y * 14}deg`)
    e.currentTarget.style.setProperty('--ry', `${x * 16}deg`)
  }

  const reset = e => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  return (
    <div className={styles.heroRight} onMouseMove={handleMove} onMouseLeave={reset}>
      <div className={styles.photoStage}>
        <span className={styles.photoGlow} aria-hidden="true" />
        <span className={styles.photoRing} aria-hidden="true" />
        <div className={styles.photoInner}>
          <img src={poto2} alt="Bayu Rizky Prayinusa" className={styles.heroPhoto} />
          <span className={styles.photoShine} aria-hidden="true" />
        </div>
        {orbitBadges.map(b => (
          <span key={b.label} className={`${styles.orbitBadge} ${b.className}`}>{b.label}</span>
        ))}
        <span className={`${styles.spark} ${styles.spark1}`} aria-hidden="true">✦</span>
        <span className={`${styles.spark} ${styles.spark2}`} aria-hidden="true">✦</span>
        <span className={`${styles.spark} ${styles.spark3}`} aria-hidden="true">✦</span>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const [ref, visible] = useReveal()

  // Spotlight that follows the cursor
  const handleMove = e => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`${styles.card} ${visible ? styles.cardVisible : ''}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms`, '--card-color': project.color }}
    >
      <div className={styles.cardThumb}>
        {project.images ? (
          <img src={project.images} alt={project.title} className={styles.thumbImg} />
        ) : (
          <span className={styles.thumbLabel}>{project.title[0]}</span>
        )}
        <span className={styles.categoryBadge}>{project.category}</span>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.desc}</p>
        <div className={styles.cardTags}>
          {project.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        {project.url ? (
          <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
            View Project <ArrowIcon />
          </a>
        ) : (
          <span className={styles.comingSoon}>Coming soon</span>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('All')
  const [animKey, setAnimKey] = useState(0)

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)
  const countOf = cat => (cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length)

  function handleFilter(cat) {
    setActive(cat)
    setAnimKey(k => k + 1)
  }

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <Reveal className={styles.hero}>
          <div className={styles.heroLeft}>
            <p className={styles.heroEyebrow}>👋 WELCOME TO MY PROJECT</p>
            <h1 className={styles.heroTitle}>
              Turning Ideas Into <span className="gradient-text">Real Products</span>
            </h1>
            <p className={styles.heroDesc}>
              I've built <strong>10+ projects</strong> ranging from company profiles,
              dashboards, e-commerce, to warehouse systems — each crafted with clean code
              and attention to detail.
            </p>
            <div className={styles.heroBadges}>
              <span className={styles.badge}>⚡ Fast Delivery</span>
              <span className={styles.badge}>🎯 Detail Oriented</span>
              <span className={styles.badge}>🤝 Team Player</span>
            </div>
          </div>
          <HeroPhoto />
        </Reveal>

        <div className={styles.filters}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.filter} ${active === cat ? styles.filterActive : ''}`}
              onClick={() => handleFilter(cat)}
            >
              {cat}
              <span className={styles.count}>{countOf(cat)}</span>
            </button>
          ))}
        </div>

        <div className={styles.grid} key={animKey}>
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className={styles.center}>
          <a href="https://github.com/BayuRizkyP" target="_blank" rel="noreferrer" className={styles.loadMore}>
            <GithubIcon size={18} /> More on GitHub
          </a>
        </div>
      </div>
    </div>
  )
}
