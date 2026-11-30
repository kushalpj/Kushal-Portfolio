import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { navLinks, profile } from '../data/portfolioData.js'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const go = (event, id) => {
    event.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary">
        <a href="#home" onClick={(event) => go(event, 'home')} className="brand-lockup">
          <span className="brand-name">{profile.name.toUpperCase()}</span>
          <span className="brand-caption">DEVELOPER</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-links"
          className="nav-toggle"
        >
          {open ? <FaXmark aria-hidden /> : <FaBars aria-hidden />}
        </button>

        <ul id="primary-links" className={`nav-links${open ? ' is-open' : ''}`}>
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => go(event, id)}
                aria-current={active === id ? 'location' : undefined}
                className={active === id ? 'is-active' : ''}
              >
                {label}
                {active === id && <motion.span layoutId="nav-marker" className="nav-marker" />}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
