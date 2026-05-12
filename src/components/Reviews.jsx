import { motion } from 'framer-motion'

const reviews = [
  {
    text: '"Bestest designer studio in town! With good parking space."',
    author: 'Happy Client',
    source: 'Google Review',
    stars: 5,
    rotation: '-2deg',
  },
  {
    text: '"Best designing outfit created by Sweta. Awesome experience 🥰"',
    author: 'Satisfied Customer',
    source: 'Google Review',
    stars: 5,
    rotation: '0.5deg',
  },
  {
    text: '"Stylish collection and owner are very friendly ❤️"',
    author: 'Loyal Patron',
    source: 'Google Review',
    stars: 5,
    rotation: '2deg',
  },
]

export default function Reviews() {
  return (
    <section
      id="reviews"
      style={{
        padding: 'clamp(5rem, 10vw, 9rem) 5vw',
        backgroundColor: '#2C1810',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle background pattern */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(
            45deg,
            rgba(196,149,106,0.03) 0px,
            rgba(196,149,106,0.03) 1px,
            transparent 1px,
            transparent 30px
          )`,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <p
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(196,149,106,0.7)',
              marginBottom: '0.8rem',
            }}
          >
            Stories From Our Clients
          </p>
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: '#F5EDE3',
              lineHeight: 1.1,
              marginBottom: '1rem',
            }}
          >
            What They Say
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}>
            <div style={{ width: '50px', height: '1px', background: 'rgba(196,149,106,0.5)' }} />
            <span style={{ color: '#C4956A', fontSize: '0.7rem' }}>◆</span>
            <div style={{ width: '50px', height: '1px', background: 'rgba(196,149,106,0.5)' }} />
          </div>
        </motion.div>

        {/* Review cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            alignItems: 'start',
          }}
        >
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotate: parseFloat(r.rotation) + (i % 2 === 0 ? -4 : 4) }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: parseFloat(r.rotation),
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: '#FDF6EE',
                padding: '2rem 1.8rem 1.8rem',
                position: 'relative',
                transform: `rotate(${r.rotation})`,
                boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
              }}
            >
              {/* Cork pin */}
              <div
                style={{
                  position: 'absolute',
                  top: '-10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #e8b87a, #C4956A, #8a5a2a)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
                  zIndex: 2,
                }}
              />

              {/* Stars */}
              <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                {Array.from({ length: r.stars }).map((_, si) => (
                  <span key={si} style={{ color: '#C4956A', fontSize: '0.9rem' }}>★</span>
                ))}
              </div>

              {/* Quote mark */}
              <p
                style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: '4rem',
                  color: 'rgba(196,149,106,0.2)',
                  lineHeight: 0.6,
                  marginBottom: '0.5rem',
                  userSelect: 'none',
                }}
              >
                "
              </p>

              {/* Review text */}
              <p
                style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontStyle: 'italic',
                  fontSize: '1.1rem',
                  color: '#2C1810',
                  lineHeight: 1.7,
                  marginBottom: '1.5rem',
                }}
              >
                {r.text}
              </p>

              {/* Divider */}
              <div
                style={{
                  height: '1px',
                  background: 'rgba(196,149,106,0.3)',
                  marginBottom: '1rem',
                }}
              />

              {/* Author */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p
                  style={{
                    fontSize: '0.75rem',
                    fontVariant: 'small-caps',
                    letterSpacing: '0.15em',
                    color: '#2C1810',
                    fontWeight: 600,
                  }}
                >
                  {r.author}
                </p>
                <p
                  style={{
                    fontSize: '0.65rem',
                    letterSpacing: '0.1em',
                    color: '#C4956A',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="#C4956A">
                    <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"/>
                  </svg>
                  {r.source}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{
            textAlign: 'center',
            marginTop: '3.5rem',
            padding: '1.5rem',
            border: '1px solid rgba(196,149,106,0.2)',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.3rem',
            margin: '3.5rem auto 0',
            width: '100%',
            maxWidth: '300px',
          }}
        >
          <div style={{ display: 'flex', gap: '4px' }}>
            {[1,2,3,4,5].map(s => <span key={s} style={{ color: '#C4956A', fontSize: '1.1rem' }}>★</span>)}
          </div>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2.2rem', color: '#F5EDE3' }}>5.0</p>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: 'rgba(245,237,227,0.5)', textTransform: 'uppercase' }}>7 Google Reviews</p>
        </motion.div>
      </div>
    </section>
  )
}
