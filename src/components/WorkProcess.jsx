import { motion } from 'framer-motion'
import AnimatedSection, { fadeUp, stagger } from './AnimatedSection.jsx'

const steps = [
  { title: 'Discover', description: 'Understand the goals, audience, and requirements.' },
  { title: 'Plan', description: 'Organize the features, structure, and design direction.' },
  { title: 'Build', description: 'Develop the application with care and clear communication.' },
  { title: 'Refine', description: 'Test the experience, fix issues, and polish the details.' },
  { title: 'Deliver', description: 'Deploy the finished work and hand it over.' },
]

export default function WorkProcess() {
  return (
    <AnimatedSection
      id="process"
      index="05"
      eyebrow="The process"
      title={<>Thoughtful from <em>start to finish.</em></>}
    >
      <motion.ol
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="process-list"
      >
        {steps.map(({ title, description }, i) => (
          <motion.li key={title} variants={fadeUp} className="process-step">
            <span className="process-number">{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.li>
        ))}
      </motion.ol>
    </AnimatedSection>
  )
}
