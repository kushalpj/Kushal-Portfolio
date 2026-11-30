import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Services from './components/Services.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import WorkProcess from './components/WorkProcess.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    // reducedMotion="user" disables transform/layout animations when the OS asks for it
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="skip-link"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Services />
        <Skills />
        <Experience />
        <WorkProcess />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
