import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', phone: '', message: '' })
  }

  return (
    <section
      id="contact"
      style={{
        padding: 'clamp(5rem, 10vw, 9rem) 5vw',
        background: '#FDF6EE',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background watermark text */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-5%',
          top: '50%',
          transform: 'translateY(-50%) rotate(90deg)',
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(4rem, 12vw, 10rem)',
          color: 'rgba(196,149,106,0.05)',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          pointerEvents: 'none',
          letterSpacing: '0.1em',
        }}
      >
        Connect
      </div>

      <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C4956A', marginBottom: '0.8rem' }}>
            Get In Touch
          </p>
          <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(2.4rem, 4vw, 3.8rem)', color: '#2C1810', lineHeight: 1.1, marginBottom: '1rem' }}>
            Write to Us
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}>
            <div style={{ width: '40px', height: '1px', background: '#C4956A' }} />
            <span style={{ color: '#C4956A', fontSize: '0.7rem' }}>◆</span>
            <div style={{ width: '40px', height: '1px', background: '#C4956A' }} />
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
        >
          <div>
            <label
              htmlFor="contact-name"
              style={{
                display: 'block',
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#C4956A',
                marginBottom: '0.4rem',
              }}
            >
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="input-rose-gold"
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              style={{
                display: 'block',
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#C4956A',
                marginBottom: '0.4rem',
              }}
            >
              Phone Number
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 00000 00000"
              required
              className="input-rose-gold"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              style={{
                display: 'block',
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#C4956A',
                marginBottom: '0.4rem',
              }}
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your dream outfit..."
              required
              rows={5}
              className="input-rose-gold"
              style={{
                resize: 'vertical',
                minHeight: '120px',
                fontFamily: 'system-ui, sans-serif',
              }}
            />
          </div>

          <motion.button
            id="contact-submit"
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '1.1rem 2.5rem',
              backgroundColor: submitted ? '#5a9a6a' : '#C4956A',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '1.1rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              transition: 'background-color 0.4s ease',
              alignSelf: 'flex-start',
              boxShadow: '0 4px 20px rgba(196,149,106,0.3)',
            }}
          >
            {submitted ? '✓ Message Sent!' : 'Send Message'}
          </motion.button>
        </motion.form>

        {/* Instagram */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
          style={{
            marginTop: '3.5rem',
            paddingTop: '2.5rem',
            borderTop: '1px solid rgba(196,149,106,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
          }}
        >
          <a
            href="https://instagram.com/almaribysp"
            target="_blank"
            rel="noopener noreferrer"
            id="instagram-link"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
              textDecoration: 'none',
              color: '#2C1810',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#C4956A'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#2C1810'}
          >
            {/* Instagram icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
            </svg>
            <span style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.1rem', letterSpacing: '0.05em' }}>
              @almaribysp
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
