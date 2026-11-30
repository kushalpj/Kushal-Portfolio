import { FaArrowUp } from 'react-icons/fa6'
import { navLinks, profile } from '../data/portfolioData.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-wordmark" aria-hidden>{profile.name.toUpperCase()}</p>
        <div className="footer-row">
          <div className="footer-credit">
            <p>{profile.name} <span>— Independent Web Developer</span></p>
            <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="footer-nav">
              {navLinks.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="footer-actions">
            <a href={profile.resume} download>Résumé</a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="back-to-top" href="#home" aria-label="Back to top">
              <FaArrowUp aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
