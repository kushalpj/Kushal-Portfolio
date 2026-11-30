import { motion } from 'framer-motion'
import AnimatedSection, { fadeUp, stagger } from './AnimatedSection.jsx'
import { skillCategories } from '../data/portfolioData.js'

export default function Skills() {
  return (
    <AnimatedSection
      id="skills"
      index="04"
      eyebrow="Technical index"
      title={<>Tools I <em>work with.</em></>}
    >
      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
        className="skill-index"
      >
        {skillCategories.map(({ title, skills }, index) => (
          <motion.div className="skill-row" key={title} variants={fadeUp}>
            <h3>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {title}
            </h3>
            <ul aria-label={`${title} skills`}>
              {skills.map(({ name }) => <li key={name}>{name}</li>)}
            </ul>
          </motion.div>
        ))}
      </motion.div>
      <p className="skills-footnote">A practical toolkit, growing with every project.</p>
    </AnimatedSection>
  )
}
