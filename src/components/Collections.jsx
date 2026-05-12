import { motion } from 'framer-motion'

const pieces = [
  { img: '/images/1.jpg', name: 'Bridal Lehenga', tag: 'Wedding', tagColor: '#b5624a' },
  { img: '/images/2.jpg', name: 'Festive Anarkali', tag: 'Festive', tagColor: '#7a5c9a' },
  { img: '/images/1.jpg', name: 'Royal Sharara', tag: 'Wedding', tagColor: '#b5624a' },
  { img: '/images/2.jpg', name: 'Ethnic Co-Ord', tag: 'Casual', tagColor: '#4a7a5c' },
  { img: '/images/1.jpg', name: 'Silk Saree Gown', tag: 'Festive', tagColor: '#7a5c9a' },
  { img: '/images/2.jpg', name: 'Indo-Western Suit', tag: 'Casual', tagColor: '#4a7a5c' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

function CollectionCard({ img, name, tag, tagColor }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8 }}
      style={{
        backgroundColor: '#FDF6EE',
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: '0 2px 20px rgba(44,24,16,0.06)',
        transition: 'box-shadow 0.3s ease',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(44,24,16,0.15)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 2px 20px rgba(44,24,16,0.06)'
      }}
    >
      {/* Image container */}
      <div style={{ height: '340px', overflow: 'hidden', position: 'relative' }}>
        <motion.img
          src={img}
          alt={name}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(196,149,106,0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(2px)',
          }}
        >
          <p
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontStyle: 'italic',
              fontSize: '1.5rem',
              color: '#fff',
              letterSpacing: '0.1em',
              borderBottom: '1px solid rgba(255,255,255,0.6)',
              paddingBottom: '6px',
            }}
          >
            View Piece
          </p>
        </motion.div>
      </div>

      {/* Card info */}
      <div
        style={{
          padding: '1.2rem 1.4rem 1.4rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <p
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: '1.2rem',
            color: '#2C1810',
            letterSpacing: '0.02em',
          }}
        >
          {name}
        </p>
        <span
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: tagColor,
            border: `1px solid ${tagColor}`,
            padding: '3px 10px',
            borderRadius: '30px',
          }}
        >
          {tag}
        </span>
      </div>
    </motion.div>
  )
}

export default function Collections() {
  return (
    <section
      id="collections"
      style={{
        padding: 'clamp(5rem, 10vw, 9rem) 5vw',
        background: 'linear-gradient(180deg, #F5EDE3 0%, #FDF6EE 100%)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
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
              color: '#C4956A',
              marginBottom: '0.8rem',
            }}
          >
            Handcrafted With Love
          </p>
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: '#2C1810',
              lineHeight: 1.1,
              marginBottom: '1rem',
            }}
          >
            The Collection
          </h2>
          {/* Decorative underline */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}>
            <div style={{ width: '50px', height: '1px', background: '#C4956A' }} />
            <span style={{ color: '#C4956A', fontSize: '0.7rem' }}>◆</span>
            <div style={{ width: '50px', height: '1px', background: '#C4956A' }} />
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {pieces.map((piece, i) => (
            <CollectionCard key={i} {...piece} />
          ))}
        </motion.div>

        {/* CTA below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
        >
          <p style={{ color: 'rgba(44,24,16,0.55)', fontSize: '0.95rem', marginBottom: '1.2rem' }}>
            Looking for something bespoke?
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'inline-block',
              padding: '0.85rem 2.2rem',
              backgroundColor: '#2C1810',
              color: '#C4956A',
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '1rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background-color 0.3s',
            }}
          >
            Book a Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
