import { motion } from 'framer-motion'
import AnimatedSection, { fadeUp, stagger } from './AnimatedSection.jsx'

const services = [
  {
    title: 'Website Development',
    description: 'Responsive, accessible websites for businesses and individuals.',
  },
  {
    title: 'React Frontend Development',
    description: 'Interactive web applications and polished frontend interfaces.',
  },
  {
    title: 'E-commerce Website Development',
    description: 'Product pages, category filtering, shopping carts, and user-friendly shopping experiences.',
  },
  {
    title: 'Portfolio Website Development',
    description: 'Professional personal websites for students and working professionals.',
  },
]

export default function Services() {
  return (
    <AnimatedSection
      id="services"
      index="03"
      eyebrow="Selected services"
      title={<>A few ways I can <em>help.</em></>}
    >
      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="service-list"
      >
        {services.map(({ title, description }, i) => (
          <motion.li key={title} variants={fadeUp} className="service-row">
            <span className="service-number">{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="service-arrow" aria-hidden>↗</span>
          </motion.li>
        ))}
      </motion.ul>
    </AnimatedSection>
  )
}
