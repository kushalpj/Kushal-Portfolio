import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaLocationDot, FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import AnimatedSection, { Reveal } from './AnimatedSection.jsx'
import { profile } from '../data/portfolioData.js'

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const isConfigured = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey)
const empty = { name: '', email: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="form-error"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const mailtoHref = () =>
    `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
      `${values.message}\n\n— ${values.name} (${values.email})`,
    )}`

  const onSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length) return

    if (!isConfigured) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: values.name,
          reply_to: values.email,
          subject: values.subject,
          message: values.message,
          to_email: profile.email,
        },
        { publicKey: EMAILJS.publicKey },
      )
      setStatus('success')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  const contactDetails = [
    { Icon: FaEnvelope, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { Icon: FaPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { Icon: FaLocationDot, label: 'Based in', value: profile.location },
  ]

  return (
    <AnimatedSection
      id="contact"
      index="08"
      eyebrow="Start a conversation"
      title={<>Have an idea? <em>Let&apos;s make it happen.</em></>}
    >
      <div className="contact-layout">
        <div className="contact-aside">
          <p className="contact-intro">Tell me what you&apos;re working on. I&apos;ll be glad to hear about it.</p>
          <ul className="contact-details">
            {contactDetails.map(({ Icon, label, value, href }) => (
              <li key={label}>
                <span className="contact-detail-icon"><Icon aria-hidden /></span>
                <div>
                  <span className="contact-detail-label">{label}</span>
                  {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                </div>
              </li>
            ))}
          </ul>
          <div className="contact-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn aria-hidden /> LinkedIn
            </a>
          </div>
        </div>

        <Reveal className="contact-form-wrap">
          <form onSubmit={onSubmit} noValidate className="contact-form">
            <div className="form-grid">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={onChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  placeholder="Your name"
                  className="contact-input"
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={onChange}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  placeholder="you@example.com"
                  className="contact-input"
                />
              </Field>
            </div>
            <Field id="subject" label="Subject" error={errors.subject}>
              <input
                id="subject"
                name="subject"
                value={values.subject}
                onChange={onChange}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                placeholder="What would you like to build?"
                className="contact-input"
              />
            </Field>
            <Field id="message" label="Message" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={onChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                placeholder="A few details about your project..."
                className="contact-input contact-message"
              />
            </Field>

            <button type="submit" disabled={status === 'sending'} className="button button--primary form-submit">
              {status === 'sending' ? 'Sending...' : 'Send message'} <span aria-hidden>↗</span>
            </button>

            <div className="form-status" aria-live="polite">
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.p key="success" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    Thanks — your message was sent.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="error" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    The message was not sent. Please email <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.
                  </motion.p>
                )}
                {status === 'unconfigured' && (
                  <motion.div key="unconfigured" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <p>The email service is not configured, so your message has not been sent.</p>
                    <a href={mailtoHref()}>Open your email app instead ↗</a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </AnimatedSection>
  )
}
