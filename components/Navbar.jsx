'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: '1.25rem 2.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(12,11,9,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid #2C2820' : 'none',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span style={{
          fontFamily: 'Bebas Neue, sans-serif',
          fontSize: '1.75rem',
          color: '#F5ECD7',
          letterSpacing: '0.1em'
        }}>WATAR</span>
        <span style={{
          fontSize: '0.65rem',
          color: '#E8611A',
          letterSpacing: '0.2em',
          fontWeight: 300
        }}>وتر — SHAWARMA</span>
      </div>

      {/* Desktop Links */}
      <div style={{
        display: 'flex',
        gap: '2.5rem',
        alignItems: 'center'
      }} className="desktop-nav">
        {['Menu', 'About', 'Gallery', 'Contact'].map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} style={{
            color: '#8C7B6B',
            textDecoration: 'none',
            fontSize: '0.8rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            transition: 'color 0.2s ease',
            fontWeight: 500
          }}
            onMouseEnter={e => e.target.style.color = '#F5ECD7'}
            onMouseLeave={e => e.target.style.color = '#8C7B6B'}
          >{link}</a>
        ))}
        <a href="#contact" style={{
          background: '#E8611A',
          color: '#0C0B09',
          padding: '0.6rem 1.4rem',
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          fontWeight: 600,
          textDecoration: 'none',
          transition: 'opacity 0.2s ease'
        }}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >Order Now</a>
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          flexDirection: 'column',
          gap: '5px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '4px'
        }}
        className="mobile-menu-btn"
      >
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            display: 'block',
            width: '24px',
            height: '1.5px',
            background: '#F5ECD7',
            transition: 'all 0.3s ease',
            transform: menuOpen
              ? i === 0 ? 'rotate(45deg) translate(4.5px, 4.5px)'
              : i === 2 ? 'rotate(-45deg) translate(4.5px, -4.5px)'
              : 'scaleX(0)'
              : 'none'
          }} />
        ))}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: '70px',
          left: 0,
          right: 0,
          background: 'rgba(12,11,9,0.98)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          borderBottom: '1px solid #2C2820'
        }}>
          {['Menu', 'About', 'Gallery', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: '#F5ECD7',
                textDecoration: 'none',
                fontSize: '1.5rem',
                fontFamily: 'Bebas Neue, sans-serif',
                letterSpacing: '0.1em'
              }}
            >{link}</a>
          ))}
          <a href="#contact" style={{
            background: '#E8611A',
            color: '#0C0B09',
            padding: '0.75rem 1.5rem',
            fontSize: '0.8rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontWeight: 600,
            textDecoration: 'none',
            textAlign: 'center'
          }}>Order Now</a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}