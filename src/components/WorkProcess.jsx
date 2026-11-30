import { motion } from 'framer-motion'
import AnimatedSection, { fadeUp, stagger } from './AnimatedSection.jsx'

const steps = [
  'Understanding client requirements',
  'Planning the design and features',
  'Developing the website',
  'Testing and fixing issues',
  'Delivering the final project',
]

export default function WorkProcess() {
  return (
    <AnimatedSection
      id="process"
      index="06"
      eyebrow="Work process"
      title={<>From idea to <span className="text-violet">delivery.</span></>}
    >
      <motion.ol
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5"
      >
        {steps.map((step, i) => (
          <motion.li key={step} variants={fadeUp} className="relative bg-ink p-6 md:p-7">
            <span className="font-mono text-sm text-lime">{String(i + 1).padStart(2, '0')}</span>
            <span aria-hidden className="my-5 block h-px w-10 bg-violet/70" />
            <h3 className="font-display text-lg font-semibold leading-snug">{step}</h3>
          </motion.li>
        ))}
      </motion.ol>
    </AnimatedSection>
  )
}
