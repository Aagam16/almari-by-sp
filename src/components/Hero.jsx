import { motion } from 'framer-motion'

const words1 = ['Open', 'to']
const words2 = ['Elegance']

function AnimatedWord({ word, delay }) {
  return (
    <motion.span
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'inline-block', marginRight: '0.3em' }}
    >
      {word}
    </motion.span>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #F5EDE3 0%, #E8D5C0 60%, #ddc9b0 100%)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 5vw',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Decorative arc */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '55vw',
          height: '55vw',
          borderRadius: '50%',
          border: '1px solid rgba(196,149,106,0.15)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-5%',
          right: '-15%',
          width: '65vw',
          height: '65vw',
          borderRadius: '50%',
          border: '1px solid rgba(196,149,106,0.08)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: '100%',
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '3rem',
          flexWrap: 'wrap',
          paddingTop: '6rem',
        }}
      >
        {/* Left: Text */}
        <div style={{ flex: '1 1 420px', maxWidth: '580px' }}>
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 3.6 }}
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#C4956A',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
            }}
          >
            <span style={{ display: 'inline-block', width: '30px', height: '1px', background: '#C4956A' }} />
            Surat's Luxury Fashion Studio
          </motion.p>

          {/* Heading */}
          <h1
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(3.5rem, 7vw, 6.5rem)',
              lineHeight: 1.08,
              color: '#2C1810',
              marginBottom: '1.5rem',
              overflow: 'hidden',
            }}
          >
            <div>
              {words1.map((w, i) => (
                <AnimatedWord key={w} word={w} delay={3.7 + i * 0.2} />
              ))}
            </div>
            <div style={{ color: '#C4956A' }}>
              {words2.map((w, i) => (
                <AnimatedWord key={w} word={w} delay={4.1 + i * 0.2} />
              ))}
            </div>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 4.4 }}
            style={{
              fontSize: '1.05rem',
              color: 'rgba(44,24,16,0.65)',
              lineHeight: 1.8,
              maxWidth: '460px',
              marginBottom: '2.5rem',
            }}
          >
            Where every outfit tells a story — Surat's finest designer studio
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 4.6 }}
          >
            <motion.a
              href="#collections"
              id="hero-cta"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'inline-block',
                padding: '1rem 2.5rem',
                border: '1.5px solid #C4956A',
                color: '#C4956A',
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: '1rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                position: 'relative',
                overflow: 'hidden',
                transition: 'color 0.35s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#C4956A'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = '#C4956A'
              }}
            >
              Explore Collection
            </motion.a>
          </motion.div>

          {/* Small stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 5.0, duration: 0.8 }}
            style={{
              display: 'flex',
              gap: '2.5rem',
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(196,149,106,0.2)',
            }}
          >
            {[['⭐ 5.0', 'Google Rating'], ['7+', 'Reviews'], ['2017', 'Est.']].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.6rem', color: '#C4956A', lineHeight: 1 }}>{num}</p>
                <p style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(44,24,16,0.5)', marginTop: '4px' }}>{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Floating Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 4.2 }}
          style={{ flex: '1 1 320px', maxWidth: '460px', display: 'flex', justifyContent: 'center' }}
        >
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'relative',
              transform: 'rotate(-3deg)',
            }}
          >
            {/* Decorative rose-gold frame */}
            <div
              style={{
                position: 'absolute',
                inset: '-12px',
                border: '1.5px solid rgba(196,149,106,0.5)',
                zIndex: 0,
                transform: 'rotate(2deg)',
              }}
            />
            <img
              src="/images/1.jpg"
              alt="Luxury ethnic bridal wear by Almari by SP"
              style={{
                width: '100%',
                maxWidth: '400px',
                height: '520px',
                objectFit: 'cover',
                position: 'relative',
                zIndex: 1,
                boxShadow: '20px 30px 60px rgba(44,24,16,0.2)',
              }}
            />
            {/* Label tag */}
            <div
              style={{
                position: 'absolute',
                bottom: '-1.5rem',
                right: '-1.5rem',
                backgroundColor: '#2C1810',
                color: '#C4956A',
                padding: '0.7rem 1.2rem',
                zIndex: 2,
                fontFamily: '"Cormorant Garamond", serif',
                fontStyle: 'italic',
                fontSize: '0.95rem',
                letterSpacing: '0.08em',
              }}
            >
              New Arrivals ✦
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(44,24,16,0.4)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, rgba(196,149,106,0.8), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
