import { motion } from 'framer-motion'
import AnimatedSection, { Reveal, fadeUp, stagger } from './AnimatedSection.jsx'
import { about, profile } from '../data/portfolioData.js'

const personalDetails = [
  { label: 'Name', value: profile.name },
  { label: 'Role', value: 'Frontend Developer' },
  { label: 'Focus', value: 'React & Web Development' },
  { label: 'Technologies', value: 'JavaScript, React, Python, Django' },
]

export default function About() {
  return (
    <AnimatedSection
      id="about"
      index="01"
      eyebrow="A short introduction"
      title={<>A Little <em>About Me</em></>}
    >
      <div className="about-layout">
        <div className="about-lede">
          <p className="about-aside-label">01 / PROFILE</p>
          <p className="about-lede-copy">
            Curious by nature.
            <br />
            Thoughtful in the details.
          </p>
          <p className="about-location">{profile.location}</p>
        </div>

        <div className="about-main">
          <div className="about-prose">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal as="p" key={paragraph} delay={index * 0.06}>
                {paragraph}
              </Reveal>
            ))}
          </div>

          <dl className="personal-details">
            {personalDetails.map(({ label, value }) => (
              <div className="detail-row" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="education-note">
            {about.facts.slice(0, 4).map(({ label, value }) => (
              <p key={label}><span>{label}</span>{value}</p>
            ))}
          </div>

          <a className="editorial-link resume-link" href={profile.resume} download>
            Download résumé <span aria-hidden>↗</span>
          </a>
        </div>
      </div>

      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        className="about-stat-line"
        aria-label="Education and project statistics"
      >
        {about.stats.map(({ value, label }) => (
          <motion.li key={label} variants={fadeUp}>
            <strong>{value}</strong>
            <span>{label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </AnimatedSection>
  )
}
