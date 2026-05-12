import { useState, useEffect } from 'react'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Collections from './components/Collections.jsx'
import Reviews from './components/Reviews.jsx'
import VisitUs from './components/VisitUs.jsx'
import Contact from './components/Contact.jsx'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Loader loading={loading} />
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.8s ease 0.3s' }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Collections />
          <Reviews />
          <VisitUs />
          <Contact />
        </main>
        <footer
          style={{
            backgroundColor: '#2C1810',
            color: '#F5EDE3',
            textAlign: 'center',
            padding: '3rem 1.5rem 2rem',
          }}
        >
          <p
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontStyle: 'italic',
              fontSize: '2.2rem',
              color: '#C4956A',
              letterSpacing: '0.08em',
              marginBottom: '0.3rem',
            }}
          >
            almari <span style={{ fontSize: '0.9rem', fontStyle: 'normal', verticalAlign: 'middle' }}>by SP</span>
          </p>
          <p style={{ fontSize: '0.85rem', color: '#C4956A', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>
            Open to Elegance · Surat, Gujarat
          </p>
          <div
            style={{
              width: '60px',
              height: '1px',
              background: 'rgba(196,149,106,0.4)',
              margin: '0 auto 1.5rem',
            }}
          />
          <p style={{ fontSize: '0.75rem', color: 'rgba(245,237,227,0.5)', letterSpacing: '0.05em' }}>
            © 2025 Almari by SP. All rights reserved.
          </p>
        </footer>
      </div>
    </>
  )
}

export default App
