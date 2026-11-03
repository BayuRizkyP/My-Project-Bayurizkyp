import Reveal from '../components/Reveal'
import useReveal from '../hooks/useReveal'
import { DownloadIcon } from '../components/icons'
import styles from './About.module.css'
import poto from '../assets/poto.png'

const experience = [
  {
    role: 'Web Developer',
    company: 'QTrust (PT Langgeng Sukses Abadi Tekhnologi)',
    period: 'Aug 2024 – Present',
    place: 'Jakarta',
    current: true,
    points: [
      'Developed and maintained admin dashboards for SeQure, a QR-based product authentication and anti-counterfeiting platform, including the Oil and Sparepart dashboard modules',
      'Built and maintained the MPM dashboard',
      'Translated requirements into responsive, reusable front-end components and integrated them with backend REST APIs',
      'Expanding into fullstack development, contributing to backend features alongside front-end work',
    ],
    tech: ['JavaScript', 'Node.js', 'PHP', 'PostgreSQL', 'REST APIs'],
  },
  {
    role: 'Web Developer',
    company: 'PT Link Pasipik Indonusa (Link Pacific Logistics – Blue Sea)',
    period: 'Jan 2024 – Jun 2024',
    place: 'Kelapa Gading, Jakarta',
    points: [
      'Developed and maintained the company profile website using WordPress',
      'Installed, repaired, and maintained computer networks and hardware; troubleshot connectivity issues',
      'Configured and managed the company network using MikroTik',
    ],
    tech: ['WordPress', 'MikroTik'],
  },
  {
    role: 'Web Developer',
    company: 'Waizly',
    period: 'Jan 2023 – Jan 2024',
    place: 'Jakarta Selatan',
    points: [
      'Developed and maintained CMS modules using PHP (Yii Framework)',
      'Implemented interactive frontend features using JavaScript and Ajax',
      'Integrated REST APIs and ensured data synchronization across components',
      'Collaborated within an Agile team and used Git for version control',
    ],
    tech: ['PHP', 'Yii', 'JavaScript', 'Ajax', 'Git'],
  },
  {
    role: 'Web Developer',
    company: 'PT Geo Dipa Energi (Persero)',
    period: 'Jan 2022 – Jan 2023',
    place: 'Jakarta Selatan',
    points: [
      'Developed a fullstack inventory management system using PHP (CodeIgniter) and built an internal helpdesk system',
      'Created test scenarios and performed manual testing on web applications; presented the applications to users during go-live',
      'Assisted with server maintenance and provided IT support when needed',
    ],
    tech: ['PHP', 'CodeIgniter', 'MySQL', 'Manual Testing'],
  },
]

const stats = [
  {
    value: '4+',
    label: 'Years Experience',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
  },
  {
    value: '10+',
    label: 'Projects Completed',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
      </svg>
    ),
  },
  {
    value: '7+',
    label: 'Happy Clients',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 13s1.5 2 4 2 4-2 4-2"/>
        <line x1="9" y1="9" x2="9.01" y2="9"/>
        <line x1="15" y1="9" x2="15.01" y2="9"/>
      </svg>
    ),
  },
  {
    value: 'Always',
    label: 'Learning',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
]

const skills = [
  { name: 'HTML/CSS', level: 95 },
  { name: 'JavaScript', level: 90 },
  { name: 'React', level: 90 },
  { name: 'Vue.js', level: 85 },
  { name: 'UI/UX', level: 80 },
  { name: 'MySQL', level: 90 },
  { name: 'PHP', level: 85 },
  { name: 'CodeIgniter', level: 80 },
  { name: 'Vibe Coding', level: 75 },
]

function SkillsCard() {
  const [ref, visible] = useReveal(0.25)
  return (
    <div ref={ref} className={`${styles.card} ${styles.skillsSection}`}>
      <p className={styles.label}>SKILLS</p>
      <div className={styles.skillsRow}>
        {skills.map((skill, i) => (
          <div key={skill.name} className={styles.skillItem}>
            <div className={styles.skillHeader}>
              <span className={styles.skillName}>{skill.name}</span>
              <span className={styles.skillPct}>{skill.level}%</span>
            </div>
            <div className={styles.bar}>
              <div
                className={styles.barFill}
                style={{ width: visible ? `${skill.level}%` : 0, transitionDelay: `${i * 70}ms` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>

        {/* Top: Bio + Photo */}
        <div className={styles.topGrid}>
          <Reveal className={styles.bioSide}>
            <p className={styles.label}>GET TO KNOW ME</p>
            <h1 className={styles.title}>
              About <span className="gradient-text">Me</span>
            </h1>
            <p className={styles.lead}>
              "Building end-to-end web solutions, from pixel-perfect UI to reliable APIs."
            </p>
            <p className={styles.desc}>
              Fullstack Developer (S.Kom, Informatics Engineering) with 4+ years of web development
              experience across JavaScript, Node.js, PHP, PostgreSQL, and REST APIs. Currently building
              admin dashboards for SeQure — a QR-based product authentication and anti-counterfeiting
              platform — at QTrust, and expanding into backend features alongside front-end work.
            </p>
            <p className={styles.desc}>
              Previous work spans CMS modules in PHP (Yii), a fullstack inventory system in CodeIgniter,
              WordPress sites, and IT infrastructure, plus hands-on testing experience that keeps quality high.
            </p>
            <p className={styles.desc}>
              When I'm not coding, you can find me learning something
              new, exploring UI/UX design, or enjoying a good cup of coffee. ☕
            </p>
          </Reveal>

          <Reveal className={styles.photoSide} delay={120}>
            <div className={styles.photoFrame}>
              <img src={poto} alt="Bayu Rizky Prayinusa" className={styles.photo} />
            </div>
            <div className={styles.photoBadge}>
              <span className={styles.badgeEmoji}>👨‍💻</span>
              <div>
                <strong>Fullstack Developer</strong>
                <span>Bekasi, Indonesia</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className={styles.statCard}>
                <div className={styles.statIconWrap}>{s.icon}</div>
                <div className={styles.statText}>
                  <strong className={styles.statValue}>{s.value}</strong>
                  <p className={styles.statLabel}>{s.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Experience */}
        <section className={styles.expSection}>
          <Reveal>
            <p className={styles.label}>CAREER JOURNEY</p>
            <h2 className={styles.sectionTitle}>
              Work <span className="gradient-text">Experience</span>
            </h2>
          </Reveal>

          <div className={styles.timeline}>
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 80} className={styles.timelineItem}>
                <span className={`${styles.dot} ${job.current ? styles.dotLive : ''}`} />
                <div className={styles.expCard}>
                  <div className={styles.expHead}>
                    <div>
                      <h3 className={styles.expRole}>{job.role}</h3>
                      <p className={styles.expCompany}>{job.company}</p>
                    </div>
                    <div className={styles.expMeta}>
                      <span className={`${styles.period} ${job.current ? styles.periodLive : ''}`}>{job.period}</span>
                      <span className={styles.place}>{job.place}</span>
                    </div>
                  </div>
                  <ul className={styles.expPoints}>
                    {job.points.map(p => <li key={p}>{p}</li>)}
                  </ul>
                  <div className={styles.expTech}>
                    {job.tech.map(t => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.eduCard}>
            <span className={styles.eduIcon}>🎓</span>
            <div>
              <p className={styles.label}>EDUCATION</p>
              <h3 className={styles.expRole}>Universitas Dian Nusantara</h3>
              <p className={styles.expCompany}>S.Kom, Informatics Engineering (Bachelor of Information Technology)</p>
            </div>
            <span className={styles.period}>2019 – 2023</span>
          </Reveal>
        </section>

        {/* Skills */}
        <SkillsCard />

        {/* CV Section */}
        <Reveal className={`${styles.card} ${styles.cvSection}`}>
          <div className={styles.cvHead}>
            <div>
              <p className={styles.label}>MY RESUME</p>
              <h2 className={styles.cvTitle}>Curriculum Vitae</h2>
            </div>
            <div className={styles.cvActions}>
              <a href="/cv.pdf" target="_blank" rel="noreferrer" className={styles.cvBtnGhost}>
                Open in new tab ↗
              </a>
              <a href="/cv.pdf" download="Resume_Bayu_Rizky_Prayinusa.pdf" className={styles.cvBtn}>
                <DownloadIcon /> Download CV
              </a>
            </div>
          </div>
          <p className={styles.desc}>
            Berikut ringkasan lengkap perjalanan profesional saya — mulai dari
            pengalaman kerja, proyek yang pernah saya kerjakan, hingga skill
            teknis yang saya kuasai. Silakan lihat detailnya di CV berikut ini.
          </p>
          <p className={styles.desc}>
            Jika kamu tertarik untuk berdiskusi lebih lanjut atau membuka
            peluang kolaborasi, jangan ragu untuk menghubungi saya melalui
            kontak yang tersedia.
          </p>
          <div className={styles.cvImageWrap}>
            <object data="/cv.pdf#view=FitH&toolbar=0&navpanes=0" type="application/pdf" className={styles.cvFrame} aria-label="Curriculum Vitae">
              <div className={styles.cvFallback}>
                <p>Preview CV tidak tersedia di browser ini.</p>
                <a href="/cv.pdf" download="Resume_Bayu_Rizky_Prayinusa.pdf" className={styles.cvBtn}>
                  <DownloadIcon /> Download CV
                </a>
              </div>
            </object>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
