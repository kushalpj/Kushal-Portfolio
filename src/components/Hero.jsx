import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/portfolioData.js'

const rotatingRoles = profile.roles
const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const [typedRole, setTypedRole] = useState(rotatingRoles[0])

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedRole(rotatingRoles[0])
      return undefined
    }

    let roleIndex = 0
    let characterIndex = rotatingRoles[0].length
    let deleting = true
    let timeoutId

    const tick = () => {
      const currentRole = rotatingRoles[roleIndex]

      if (deleting) {
        characterIndex -= 1
        setTypedRole(currentRole.slice(0, characterIndex))
        if (characterIndex === 0) {
          roleIndex = (roleIndex + 1) % rotatingRoles.length
          deleting = false
        }
      } else {
        characterIndex += 1
        setTypedRole(rotatingRoles[roleIndex].slice(0, characterIndex))
        if (characterIndex === rotatingRoles[roleIndex].length) deleting = true
      }

      const delay =
        characterIndex === 0
          ? 260
          : deleting && characterIndex === currentRole.length
            ? 1500
            : deleting
              ? 48
              : 82
      timeoutId = window.setTimeout(tick, delay)
    }

    timeoutId = window.setTimeout(tick, 1600)
    return () => window.clearTimeout(timeoutId)
  }, [shouldReduceMotion])

  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <div className="hero-topline">
          <p className="hero-overline">
            <span className="hero-overline-number" aria-hidden>01</span>
            Independent web developer
          </p>
          <p className="hero-location">{profile.location}</p>
        </div>

        <div className="hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease }}
          >
            <p className="hero-index">PORTFOLIO <span>—</span> 2026</p>
            <h1 className="hero-title">
              Building Digital
              <br />
              Experiences
              <br />
              <em>With Purpose.</em>
            </h1>
            <p className="hero-introduction">
              I&apos;m Kushal, a developer focused on creating clean, functional and user-friendly web experiences.
            </p>

            <p className="hero-role" aria-label={rotatingRoles.join(', ')}>
              <span className="hero-role-label">Currently working as</span>
              <span className="hero-role-value" aria-live="off">{typedRole}</span>
              {!shouldReduceMotion && <span className="typing-cursor" aria-hidden />}
            </p>

            <div className="hero-actions">
              <a className="button button--primary" href="#projects">
                View Selected Work <span aria-hidden>↘</span>
              </a>
              <a className="button button--text" href="#contact">
                Let&apos;s Talk <span aria-hidden>↗</span>
              </a>
            </div>

            <ul className="hero-socials" aria-label="Social links">
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={`mailto:${profile.email}`}>Email</a></li>
            </ul>
          </motion.div>

          <motion.figure
            className="hero-portrait"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
          >
            <div className="portrait-frame">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} fetchPriority="high" />
              <span className="portrait-index" aria-hidden>KPJ / 01</span>
            </div>
            <figcaption>
              <span>Frontend · React · Django</span>
              <span>Bengaluru, India</span>
            </figcaption>
          </motion.figure>
        </div>

        <a className="hero-scroll" href="#about">
          <span>Scroll to discover</span>
          <span aria-hidden>↓</span>
        </a>
      </div>
    </section>
  )
}
