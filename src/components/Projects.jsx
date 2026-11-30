import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6'
import AnimatedSection from './AnimatedSection.jsx'
import { projects } from '../data/portfolioData.js'

/* Abstract illustrations drawn in SVG — original artwork, no screenshots or fake metrics. */
function Visual({ kind }) {
  const common = 'project-illustration'
  const stroke = { stroke: '#D96B43', strokeWidth: 1.5, fill: 'none' }
  const lime = '#D96B43'
  switch (kind) {
    case 'waste':
      return (
        <svg viewBox="0 0 400 240" className={common} role="img" aria-label="Neural network layers feeding a map with pins">
          {[60, 110, 160].map((x, c) =>
            [50, 90, 130, 170].slice(0, c === 1 ? 3 : 4).map((y, r) => (
              <circle key={`${c}-${r}`} cx={x} cy={y + (c === 1 ? 20 : 0)} r="9" fill="#E8E3D9" {...stroke} />
            )),
          )}
          <path d="M69 50L101 70M69 90L101 90M69 130L101 110M119 70L151 50M119 90L151 90M119 110L151 130" {...stroke} opacity=".5" />
          <path d="M215 70h110l25 30-20 80H225l-25-70z" fill="#E8E3D9" {...stroke} />
          <path d="M235 100l40 18 30-30M245 150l50-20" {...stroke} opacity=".4" />
          {[[260, 110], [305, 88], [290, 150]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="14" fill={lime} opacity=".18" />
              <circle cx={x} cy={y} r="5" fill={lime} />
            </g>
          ))}
        </svg>
      )
    case 'shop':
      return (
        <svg viewBox="0 0 400 240" className={common} role="img" aria-label="Product grid and shopping cart">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={40 + i * 92} y="50" width="80" height="100" rx="12" fill="#E8E3D9" {...stroke} />
              <rect x={50 + i * 92} y="60" width="60" height="44" rx="8" fill="#D96B43" opacity={0.15 + i * 0.1} />
              <rect x={50 + i * 92} y="114" width="44" height="6" rx="3" fill="#77756F" opacity=".6" />
              <rect x={50 + i * 92} y="128" width="26" height="8" rx="4" fill={lime} />
            </g>
          ))}
          <path d="M70 185h20l10 24h60l10-30H98" {...stroke} stroke={lime} />
          <circle cx="112" cy="218" r="5" fill={lime} />
          <circle cx="150" cy="218" r="5" fill={lime} />
        </svg>
      )
    case 'blood':
      return (
        <svg viewBox="0 0 400 240" className={common} role="img" aria-label="Blood drop connected to hospital and donor nodes">
          <path d="M200 40c30 42 52 66 52 94a52 52 0 01-104 0c0-28 22-52 52-94z" fill="#D96B43" opacity=".2" {...stroke} />
          <path d="M200 100v50M175 125h50" stroke={lime} strokeWidth="6" strokeLinecap="round" />
          {[[70, 70], [330, 70], [70, 180], [330, 180]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y}L200 125`} {...stroke} strokeDasharray="4 6" opacity=".6" />
              <circle cx={x} cy={y} r="18" fill="#E8E3D9" {...stroke} />
              <circle cx={x} cy={y} r="5" fill={lime} />
            </g>
          ))}
        </svg>
      )
    case 'weather':
      return (
        <svg viewBox="0 0 400 240" className={common} role="img" aria-label="Weather forecast illustration with cloud, sun, temperature, and humidity">
          <circle cx="128" cy="93" r="31" fill="#D96B43" opacity=".2" />
          <circle cx="128" cy="93" r="17" fill="#D96B43" opacity=".85" />
          <path
            d="M92 159a31 31 0 0 1 4-61 43 43 0 0 1 82 9 27 27 0 0 1 2 53H92z"
            fill="#E8E3D9"
            {...stroke}
          />
          <path d="M113 176l-8 15m38-15-8 15m38-15-8 15" stroke={lime} strokeWidth="4" strokeLinecap="round" opacity=".7" />
          <rect x="235" y="52" width="104" height="136" rx="18" fill="#E8E3D9" {...stroke} />
          <text x="287" y="111" fill="#171717" fontSize="31" fontFamily="sans-serif" textAnchor="middle">24°</text>
          <path d="M262 129h50" stroke="#D96B43" strokeWidth="4" strokeLinecap="round" />
          <path d="M276 151c0-7 11-16 11-16s11 9 11 16a11 11 0 0 1-22 0z" fill="#D96B43" opacity=".75" />
          <path d="M250 170h73" stroke="#77756F" opacity=".35" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 400 240" className={common} role="img" aria-label="Decision tree and bar comparison chart">
          <g {...stroke}>
            <circle cx="110" cy="50" r="11" fill="#E8E3D9" />
            <circle cx="65" cy="115" r="11" fill="#E8E3D9" />
            <circle cx="155" cy="115" r="11" fill="#E8E3D9" />
            <circle cx="40" cy="180" r="9" fill="#E8E3D9" />
            <circle cx="90" cy="180" r="9" fill="#E8E3D9" />
            <path d="M104 60L70 105M116 60L150 105M60 125L44 172M70 125L86 172" />
          </g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={225 + i * 36} y={170 - [70, 110, 85, 120][i]} width="24" height={[70, 110, 85, 120][i]} rx="6" fill={lime} opacity={i === 3 ? 0.9 : 0.35} />
          ))}
          <path d="M215 172h160" stroke="#77756F" opacity=".4" />
        </svg>
      )
  }
}

function ProjectCard({ p, number, featured = false, onComingSoon }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`work-project${featured ? ' work-project--featured' : ''}`}
    >
      <div className="project-artwork-wrap">
        <div className="project-artwork-index">{number}</div>
        <div className="project-artwork">
          <Visual kind={p.visual} />
        </div>
        <p className="project-artwork-caption">{p.kicker}</p>
      </div>

      <div className="project-copy">
        <p className="project-kicker">PROJECT {number} <span>—</span> {p.kicker}</p>
        <h3>{p.title}</h3>
        <div className="project-description">
          {p.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        {p.features.length > 0 && (
          <ul className="project-features">
            {p.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        )}

        <ul className="project-tech" aria-label="Technologies used">
          {p.tech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>

        <div className="project-actions">
          {p.live ? (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="button button--primary">
              Live Demo <FaArrowUpRightFromSquare aria-hidden />
            </a>
          ) : (
            <button type="button" onClick={onComingSoon} className="button button--primary">
              Live Demo <FaArrowUpRightFromSquare aria-hidden />
            </button>
          )}
          {p.github ? (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="button button--outline">
              GitHub Repository <FaGithub aria-hidden />
            </a>
          ) : (
            <span className="disabled-action" title="Repository coming soon">
              <button type="button" disabled aria-label="GitHub Repository — Repository coming soon" className="button button--disabled">
                GitHub Repository <FaGithub aria-hidden />
              </button>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [toastVisible, setToastVisible] = useState(false)
  const toastTimer = useRef(null)
  const featuredProject = projects.find((project) => project.id === 'weather-forecast') || projects[0]
  const otherProjects = projects.filter((project) => project !== featuredProject)

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const showComingSoon = () => {
    window.clearTimeout(toastTimer.current)
    setToastVisible(true)
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 2600)
  }

  return (
    <AnimatedSection
      id="projects"
      index="02"
      eyebrow="Selected work"
      title={<>A record of <em>making.</em></>}
    >
      <p className="work-intro">
        A selection of project work across web applications, e-commerce, and data-led tools.
      </p>
      <div className="featured-project">
        <ProjectCard
          p={featuredProject}
          number={String(projects.indexOf(featuredProject) + 1).padStart(2, '0')}
          featured
          onComingSoon={showComingSoon}
        />
      </div>
      <div className="project-grid">
        {otherProjects.map((project) => (
          <ProjectCard
            key={project.id}
            p={project}
            number={String(projects.indexOf(project) + 1).padStart(2, '0')}
            onComingSoon={showComingSoon}
          />
        ))}
      </div>
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="status"
            aria-live="polite"
            className="project-toast"
          >
            Live demo coming soon!
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  )
}
