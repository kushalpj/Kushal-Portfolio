import { motion } from 'framer-motion'
import AnimatedSection, { fadeUp } from './AnimatedSection.jsx'
import { experience } from '../data/portfolioData.js'

export default function Experience() {
  return (
    <AnimatedSection
      id="experience"
      index="06"
      eyebrow="Experience"
      title={<>Learning by <em>doing.</em></>}
    >
      <div className="experience-list">
        {experience.map((job) => (
          <motion.article
            key={`${job.role}-${job.company}`}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="experience-entry"
          >
            <div className="experience-heading">
              <p className="experience-year">{job.year}</p>
              <h3>{job.role}</h3>
              <p className="experience-company">{job.company}</p>
            </div>
            <ul className="experience-points">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </AnimatedSection>
  )
}
