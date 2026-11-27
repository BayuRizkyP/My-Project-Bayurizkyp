import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { projects, featuredIds } from '../data/projects'
import { experience } from '../data/experience'
import ProjectRow from '../components/ProjectRow'
import styles from './Home.module.css'

const EMAIL = 'bayurizkyprayinusa@gmail.com'

export default function Home() {
  const featured = featuredIds.map(id => projects.find(p => p.id === id)).filter(Boolean)

  return (
    <div className="container">
      {/* Intro */}
      <section className={styles.intro}>
        <p className="meta">Web developer · Bekasi, Indonesia</p>
        <h1 className={styles.headline}>
          I build web apps and dashboards that make <em>complex data</em>{' '}
          easy to work with.
        </h1>
        <div className={styles.introBody}>
          <p>
            Four years of shipping web apps: CMS modules in Yii, an inventory
            system in CodeIgniter, company sites in WordPress, and now React
            dashboards on top of REST APIs. Lately I’ve been moving down the
            stack and picking up backend work in Node.js and PostgreSQL.
          </p>
          <p className={styles.introLinks}>
            <Link to="/projects" className="link-underline">See the work</Link>
            <a href="/cv.pdf" download="Resume_Bayu_Rizky_Prayinusa.pdf" className="link-underline">Download CV</a>
            <a href={`mailto:${EMAIL}`} className="link-underline">{EMAIL}</a>
          </p>
        </div>
      </section>

      {/* Now */}
      <Reveal as="section" className={styles.now}>
        <h2 className={styles.label}>Now</h2>
        <ul className={styles.nowList}>
          <li>Building admin dashboards and internal tools with React and Laravel.</li>
          <li>Turning business requirements into clean, usable interfaces.</li>
          <li>Growing into fullstack work with Node.js and PostgreSQL.</li>
        </ul>
      </Reveal>

      {/* Selected work */}
      <section className={styles.work}>
        <div className={styles.sectionHead}>
          <h2 className={styles.label}>Selected work</h2>
          <Link to="/projects" className="link-underline meta">All {projects.length} projects →</Link>
        </div>
        <ol className={styles.workList}>
          {featured.map((p, i) => (
            <Reveal as="li" key={p.id}>
              <ProjectRow project={p} index={i + 1} />
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Background */}
      <Reveal as="section" className={styles.background}>
        <div className={styles.sectionHead}>
          <h2 className={styles.label}>Before this</h2>
          <Link to="/about" className="link-underline meta">Full history →</Link>
        </div>
        <ul className={styles.bgList}>
          {experience.filter(job => !job.current).map(job => (
            <li key={job.company}>
              <span className="meta">{job.period}</span>
              <span className={styles.bgCompany}>{job.short}</span>
              <span className={styles.bgWhat}>{job.summary}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}
