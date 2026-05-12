import { motion } from 'framer-motion'

function WardrobeIllustration() {
  return (
    <svg
      viewBox="0 0 300 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxWidth: '300px', height: 'auto' }}
    >
      {/* Main body */}
      <rect x="20" y="60" width="260" height="300" rx="2" stroke="#C4956A" strokeWidth="1.5" fill="rgba(196,149,106,0.04)" />
      {/* Arch top */}
      <path
        d="M20 90 Q20 60 50 60 L250 60 Q280 60 280 90"
        stroke="#C4956A"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Center divider */}
      <line x1="150" y1="60" x2="150" y2="360" stroke="#C4956A" strokeWidth="1.5" />
      {/* Left door arch detail */}
      <path
        d="M40 140 Q40 100 85 100 Q130 100 130 140"
        stroke="#C4956A"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      {/* Right door arch detail */}
      <path
        d="M170 140 Q170 100 215 100 Q260 100 260 140"
        stroke="#C4956A"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      {/* Left inner panel */}
      <rect x="35" y="145" width="100" height="190" rx="1" stroke="#C4956A" strokeWidth="0.8" fill="none" opacity="0.5" />
      {/* Right inner panel */}
      <rect x="165" y="145" width="100" height="190" rx="1" stroke="#C4956A" strokeWidth="0.8" fill="none" opacity="0.5" />
      {/* Left handle */}
      <circle cx="128" cy="240" r="5" stroke="#C4956A" strokeWidth="1.5" fill="rgba(196,149,106,0.3)" />
      {/* Right handle */}
      <circle cx="172" cy="240" r="5" stroke="#C4956A" strokeWidth="1.5" fill="rgba(196,149,106,0.3)" />
      {/* Top decorative line */}
      <line x1="35" y1="75" x2="265" y2="75" stroke="#C4956A" strokeWidth="0.8" opacity="0.5" />
      {/* Base */}
      <rect x="10" y="355" width="280" height="8" rx="2" stroke="#C4956A" strokeWidth="1" fill="rgba(196,149,106,0.08)" />
      {/* Corner decorations */}
      <rect x="20" y="60" width="14" height="14" stroke="#C4956A" strokeWidth="1" fill="none" opacity="0.6" />
      <rect x="266" y="60" width="14" height="14" stroke="#C4956A" strokeWidth="1" fill="none" opacity="0.6" />
    </svg>
  )
}

export default function VisitUs() {
  const mapsUrl = 'https://maps.google.com/?q=Almari,+Vesu+Canal+Rd,+near+Rupali+Junction,+Janta+Nagar,+Navrachna+Society,+Bhatar,+Athwa,+Surat,+Gujarat+395001'

  return (
    <section
      id="visit"
      style={{
        padding: 'clamp(5rem, 10vw, 9rem) 5vw',
        background: '#F5EDE3',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <p style={{ fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#C4956A', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <span style={{ width: '24px', height: '1px', background: '#C4956A', display: 'inline-block' }} />
            Find Us
          </p>
          <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(2.4rem, 4vw, 3.8rem)', color: '#2C1810', lineHeight: 1.1 }}>
            Visit the Atelier
          </h2>
        </motion.div>

        <div
          style={{
            display: 'flex',
            gap: 'clamp(3rem, 8vw, 7rem)',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ flex: '1 1 320px' }}
          >
            {/* Rating */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.7rem',
                backgroundColor: '#FDF6EE',
                border: '1px solid rgba(196,149,106,0.3)',
                padding: '0.6rem 1.2rem',
                marginBottom: '2.5rem',
              }}
            >
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1,2,3,4,5].map(s => <span key={s} style={{ color: '#C4956A', fontSize: '0.85rem' }}>★</span>)}
              </div>
              <span style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.1rem', color: '#2C1810' }}>5.0</span>
              <span style={{ fontSize: '0.7rem', color: 'rgba(44,24,16,0.5)', letterSpacing: '0.1em' }}>· 7 Google Reviews</span>
            </div>

            {/* Address */}
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C4956A', marginBottom: '0.6rem' }}>Address</p>
              <p style={{ fontSize: '1.05rem', color: 'rgba(44,24,16,0.75)', lineHeight: 1.8 }}>
                Almari, Vesu Canal Rd,<br />
                near Rupali Junction, Janta Nagar,<br />
                Navrachna Society, Bhatar, Athwa,<br />
                Surat, Gujarat 395001
              </p>
            </div>

            {/* Hours */}
            <div style={{ marginBottom: '2.5rem' }}>
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C4956A', marginBottom: '0.6rem' }}>Hours</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span
                  style={{
                    display: 'inline-block',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#5a9a6a',
                    boxShadow: '0 0 6px rgba(90,154,106,0.5)',
                  }}
                />
                <p style={{ fontSize: '1.05rem', color: 'rgba(44,24,16,0.75)' }}>
                  Open · <span style={{ color: 'rgba(44,24,16,0.5)' }}>Closes 7:30 PM</span>
                </p>
              </div>
            </div>

            {/* CTA */}
            <motion.a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="get-directions-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.7rem',
                padding: '1rem 2rem',
                backgroundColor: '#C4956A',
                color: '#fff',
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: '1rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(196,149,106,0.35)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Get Directions
            </motion.a>
          </motion.div>

          {/* Right: Wardrobe Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{
              flex: '1 1 260px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <WardrobeIllustration />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
