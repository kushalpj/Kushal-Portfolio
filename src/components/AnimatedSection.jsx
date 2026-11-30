import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
}

export const stagger = (delay = 0.1, start = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay, delayChildren: start } },
})

/** Section wrapper: semantic <section> with consistent spacing + viewport reveal. */
export default function AnimatedSection({ id, index, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`section section--${id} ${className}`}>
      <motion.header
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="section-heading"
      >
        <motion.p variants={fadeUp} className="section-eyebrow">
          <span className="section-number">{index}</span>
          <span>{eyebrow}</span>
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="section-title"
        >
          {title}
        </motion.h2>
      </motion.header>
      <div className="section-content">{children}</div>
    </section>
  )
}

/** Generic viewport reveal for any block. */
export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </Tag>
  )
}
