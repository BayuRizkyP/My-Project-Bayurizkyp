import Reveal from '../components/Reveal'
import { experience } from '../data/experience'
import styles from './About.module.css'
import poto from '../assets/poto.png'

const skills = [
  { group: 'Front end', items: ['JavaScript', 'React', 'Vue.js', 'HTML & CSS', 'Tailwind CSS', 'Bootstrap', 'jQuery'] },
  { group: 'Back end', items: ['PHP', 'Laravel', 'CodeIgniter', 'Yii', 'Node.js', 'REST APIs'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL'] },
  { group: 'Other', items: ['Git', 'Figma', 'WordPress', 'MikroTik', 'Manual testing'] },
]

export default function About() {
  return (
    <div className="container">
      <section className={styles.top}>
        <div className={styles.bio}>
          <h1 className={styles.title}>About</h1>
          <p className={styles.lead}>
            I’m Bayu, a web developer from Bekasi. I started on PHP and
            WordPress, spent a few years on CMS and inventory systems, and now
            work mostly in React on dashboards for QTrust.
          </p>
          <p>
            At QTrust I build the admin side of SeQure, a QR-based product
            authentication and anti-counterfeiting platform, along with the
            MPM dashboard. Most days that means turning requirements into
            reusable components and wiring them to REST APIs. More and more
            it also means writing the API side myself.
          </p>
          <p>
            Before that I wrote CMS modules in Yii at Waizly, built an
            inventory system and helpdesk in CodeIgniter at Geo Dipa Energi,
            and looked after a WordPress site and the office network at Link
            Pacific Logistics.
          </p>
          <p className={styles.links}>
            <a href="/cv.pdf" download="Resume_Bayu_Rizky_Prayinusa.pdf" className="link-underline">Download CV (PDF)</a>
            <a href="/cv.pdf" target="_blank" rel="noreferrer" className="link-underline">Open in browser</a>
          </p>
        </div>

        <figure className={styles.photo}>
          <img src={poto} alt="Bayu Rizky Prayinusa" />
        </figure>
      </section>

      <Reveal as="section" className={styles.section}>
        <h2 className={styles.label}>Experience</h2>
        <ol className={styles.jobs}>
          {experience.map(job => (
            <li key={job.company} className={styles.job}>
              <div className={styles.jobMeta}>
                <p className="meta">{job.period}</p>
                <p className="meta">{job.place}</p>
              </div>
              <div>
                <h3 className={styles.jobTitle}>
                  {job.role}, <span>{job.company}</span>
                </h3>
                <ul className={styles.points}>
                  {job.points.map(p => <li key={p}>{p}</li>)}
                </ul>
                <p className={`meta ${styles.tech}`}>{job.tech.join(' / ')}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" className={styles.section}>
        <h2 className={styles.label}>Education</h2>
        <div className={styles.job}>
          <div className={styles.jobMeta}>
            <p className="meta">2019 – 2023</p>
          </div>
          <div>
            {/* TODO(Bayu): check this against LinkedIn — university and major */}
            <h3 className={styles.jobTitle}>
              S.Kom, Informatics Engineering, <span>Universitas Dian Nusantara</span>
            </h3>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className={styles.section}>
        <h2 className={styles.label}>Tools I work with</h2>
        <dl className={styles.skills}>
          {skills.map(s => (
            <div key={s.group} className={styles.skillRow}>
              <dt className="meta">{s.group}</dt>
              <dd>{s.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  )
}
