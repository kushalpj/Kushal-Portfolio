import { motion } from 'framer-motion'
import { FaLaptopCode, FaReact, FaCartShopping, FaAddressCard } from 'react-icons/fa6'
import AnimatedSection, { fadeUp, stagger } from './AnimatedSection.jsx'

const services = [
  {
    title: 'Website Development',
    description: 'Responsive, accessible websites for businesses and individuals.',
    Icon: FaLaptopCode,
  },
  {
    title: 'React Frontend Development',
    description: 'Interactive web applications and polished frontend interfaces.',
    Icon: FaReact,
  },
  {
    title: 'E-commerce Website Development',
    description: 'Product pages, category filtering, shopping carts, and user-friendly shopping experiences.',
    Icon: FaCartShopping,
  },
  {
    title: 'Portfolio Website Development',
    description: 'Professional personal websites for students and working professionals.',
    Icon: FaAddressCard,
  },
]

export default function Services() {
  return (
    <AnimatedSection
      id="services"
      index="03"
      eyebrow="Services"
      title={<>What I can build <span className="text-violet">for you.</span></>}
    >
      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid gap-5 sm:grid-cols-2"
      >
        {services.map(({ title, description, Icon }, i) => (
          <motion.li
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group glass flex gap-5 rounded-3xl p-6 transition-colors hover:border-violet/40 sm:p-8"
          >
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-violet/15 text-violet transition group-hover:bg-lime group-hover:text-ink">
              <Icon aria-hidden />
            </span>
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-lime">
                0{i + 1}
              </p>
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{description}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </AnimatedSection>
  )
}
