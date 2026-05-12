import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const particles = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  x: 15 + Math.random() * 70,
  delay: 0.6 + i * 0.18,
  size: 4 + Math.random() * 5,
}))

function Door({ side }) {
  const isLeft = side === 'left'
  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: isLeft ? -105 : 105 }}
      transition={{ type: 'spring', stiffness: 40, damping: 15, delay: 0.5 }}
      style={{
        position: 'absolute',
        top: 0,
        [isLeft ? 'left' : 'right']: 0,
        width: '50%',
        height: '100%',
        backgroundColor: '#2C1810',
        transformOrigin: isLeft ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        zIndex: 50,
        boxShadow: isLeft
          ? '4px 0 30px rgba(0,0,0,0.6)'
          : '-4px 0 30px rgba(0,0,0,0.6)',
      }}
    >
      {/* Outer gold border */}
      <div
        style={{
          position: 'absolute',
          inset: '20px',
          border: '1.5px solid rgba(196,149,106,0.55)',
          pointerEvents: 'none',
        }}
      />
      {/* Inner gold border */}
      <div
        style={{
          position: 'absolute',
          inset: '32px',
          border: '1px solid rgba(196,149,106,0.3)',
          pointerEvents: 'none',
        }}
      />

      {/* Mughal arch panel */}
      <div
        style={{
          width: '55%',
          height: '55%',
          border: '1.5px solid rgba(196,149,106,0.5)',
          borderRadius: '50% 50% 0 0 / 30% 30% 0 0',
          marginBottom: '10%',
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '18px',
        }}
      >
        {/* Tiny arch pattern */}
        <div
          style={{
            width: '70%',
            height: '40%',
            border: '1px solid rgba(196,149,106,0.3)',
            borderRadius: '50% 50% 0 0 / 40% 40% 0 0',
          }}
        />
      </div>

      {/* Handle */}
      <div
        style={{
          width: '22px',
          height: '22px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #e8b87a, #C4956A, #a07040)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,220,150,0.4)',
          position: 'absolute',
          top: '50%',
          [isLeft ? 'right' : 'left']: '14%',
          transform: 'translateY(-50%)',
        }}
      />

      {/* Brand text */}
      <p
        style={{
          position: 'absolute',
          bottom: '14%',
          color: 'rgba(196,149,106,0.6)',
          fontFamily: '"Cormorant Garamond", serif',
          fontStyle: 'italic',
          fontSize: '1.1rem',
          letterSpacing: '0.2em',
        }}
      >
        {isLeft ? 'al' : 'mari'}
      </p>
    </motion.div>
  )
}

export default function Loader({ loading }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!loading) {
      const t = setTimeout(() => setVisible(false), 900)
      return () => clearTimeout(t)
    }
  }, [loading])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: loading ? 1 : 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            overflow: 'hidden',
          }}
        >
          {/* Blurred hero behind */}
          <motion.div
            initial={{ filter: 'blur(12px)', scale: 1.04 }}
            animate={{ filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 1.8, delay: 0.8, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, #F5EDE3 0%, #E8D5C0 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <p
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(3rem, 8vw, 7rem)',
                color: 'rgba(44,24,16,0.15)',
                letterSpacing: '0.1em',
                userSelect: 'none',
              }}
            >
              Almari
            </p>
          </motion.div>

          {/* Golden particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 0.9, 0], y: -120 }}
              transition={{ duration: 2, delay: p.delay, repeat: Infinity, repeatDelay: 0.4 }}
              style={{
                position: 'absolute',
                bottom: '30%',
                left: `${p.x}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                borderRadius: '50%',
                background: '#C4956A',
                boxShadow: '0 0 6px rgba(196,149,106,0.7)',
                zIndex: 55,
              }}
            />
          ))}

          {/* Doors */}
          <div
            className="perspective-container"
            style={{
              position: 'absolute',
              inset: 0,
              perspective: '1200px',
            }}
          >
            <Door side="left" />
            <Door side="right" />
          </div>

          {/* Center seam line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              width: '2px',
              height: '100%',
              background: 'linear-gradient(to bottom, transparent, rgba(196,149,106,0.4), transparent)',
              zIndex: 60,
              transform: 'translateX(-50%)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
