import { motion } from 'framer-motion'
import AnimatedSection, { fadeUp, stagger } from './AnimatedSection.jsx'
import { education } from '../data/portfolioData.js'

export default function Education() {
  return (
    <AnimatedSection
      id="education"
      index="07"
      eyebrow="Education"
      title={<>The foundation <em>behind the work.</em></>}
    >
      <motion.ol
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
        className="education-list"
      >
        {education.map((item, index) => (
          <motion.li key={item.title} variants={fadeUp} className="education-entry">
            <span className="education-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="education-years">{item.years}</span>
            <div className="education-detail">
              <h3>{item.title}</h3>
              <p>{item.school}</p>
            </div>
            <span className="education-score">{item.score}</span>
          </motion.li>
        ))}
      </motion.ol>
    </AnimatedSection>
  )
}
