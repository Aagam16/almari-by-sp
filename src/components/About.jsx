import { motion } from 'framer-motion'

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: 'clamp(5rem, 10vw, 9rem) 5vw',
        background: '#FDF6EE',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background watermark */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(6rem, 20vw, 16rem)',
          color: 'rgba(196,149,106,0.07)',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          pointerEvents: 'none',
          letterSpacing: '0.05em',
          lineHeight: 1,
        }}
      >
        अलमारी
      </div>

      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          gap: 'clamp(3rem, 8vw, 7rem)',
          alignItems: 'center',
          flexWrap: 'wrap',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Left decorative column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ flex: '1 1 260px', minWidth: '220px', maxWidth: '320px' }}
        >
          <div
            style={{
              width: '100%',
              aspectRatio: '4/5',
              position: 'relative',
              border: '1.5px solid rgba(196,149,106,0.3)',
            }}
          >
            <img
              src="/images/2.jpg"
              alt="Designer Sweta at Almari boutique"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {/* Corner accents */}
            {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((pos) => {
              const [v, h] = pos.split('-')
              return (
                <div
                  key={pos}
                  style={{
                    position: 'absolute',
                    [v]: '-8px',
                    [h]: '-8px',
                    width: '20px',
                    height: '20px',
                    borderTop: v === 'top' ? '2px solid #C4956A' : 'none',
                    borderBottom: v === 'bottom' ? '2px solid #C4956A' : 'none',
                    borderLeft: h === 'left' ? '2px solid #C4956A' : 'none',
                    borderRight: h === 'right' ? '2px solid #C4956A' : 'none',
                  }}
                />
              )
            })}
          </div>
        </motion.div>

        {/* Right: Story */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ flex: '1 1 340px' }}
        >
          <p
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#C4956A',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
            }}
          >
            <span style={{ width: '24px', height: '1px', background: '#C4956A', display: 'inline-block' }} />
            The Atelier
          </p>

          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(2.4rem, 4vw, 3.8rem)',
              color: '#2C1810',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
            }}
          >
            Our Story
          </h2>

          {/* Diamond divider */}
          <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.8rem', color: '#C4956A', fontSize: '0.7rem' }}>
            ◆ ◆ ◆
          </div>

          <p
            style={{
              fontSize: '1.05rem',
              color: 'rgba(44,24,16,0.7)',
              lineHeight: 1.9,
              marginBottom: '1.4rem',
            }}
          >
            <strong style={{ color: '#2C1810', fontFamily: '"Cormorant Garamond", serif', fontSize: '1.15rem' }}>Almari by SP</strong> is Surat's premium designer fashion studio, founded by the visionary designer <strong style={{ color: '#2C1810' }}>Sweta</strong>. The name "Almari" — meaning wardrobe — embodies our philosophy: that your wardrobe is a curated universe of your finest moments.
          </p>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'rgba(44,24,16,0.7)',
              lineHeight: 1.9,
              marginBottom: '2rem',
            }}
          >
            We specialize in bespoke ethnic wear — from opulent bridal lehengas and regal anarkalis to contemporary Indo-western ensembles. Every stitch is a conversation between tradition and modern elegance, crafted with love in the heart of Surat, Gujarat.
          </p>

          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[['Bespoke', 'Craftsmanship'], ['Surat', 'Gujarat'], ['Ethnic & Fusion', 'Speciality']].map(([title, sub]) => (
              <div key={title}>
                <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem', color: '#C4956A', marginBottom: '2px' }}>{title}</p>
                <p style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(44,24,16,0.45)' }}>{sub}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
