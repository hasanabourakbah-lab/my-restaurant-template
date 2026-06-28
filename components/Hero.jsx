'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const textRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (textRef.current) {
        const scrollY = window.scrollY
        textRef.current.style.transform = `translateY(${scrollY * 0.3}px)`
        textRef.current.style.opacity = 1 - scrollY / 600
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="hero" style={{
      position: 'relative',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: '#0C0B09'
    }}>
      {/* Background image overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'url("https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=1600&q=80") center/cover no-repeat',
        opacity: 0.25,
        filter: 'saturate(0.6)'
      }} />

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(12,11,9,0.3) 0%, rgba(12,11,9,0.1) 40%, rgba(12,11,9,0.9) 100%)'
      }} />

      {/* Arabic watermark */}
      <div style={{
        position: 'absolute',
        fontSize: 'clamp(12rem, 30vw, 28rem)',
        fontFamily: 'serif',
        color: '#F5ECD7',
        opacity: 0.03,
        userSelect: 'none',
        letterSpacing: '-0.05em',
        lineHeight: 1,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        whiteSpace: 'nowrap'
      }}>وتر</div>

      {/* Content */}
      <div ref={textRef} style={{
        position: 'relative',
        textAlign: 'center',
        padding: '0 1.5rem',
        zIndex: 2
      }}>
        <p style={{
          fontSize: '0.75rem',
          letterSpacing: '0.4em',
          textTransform: 'uppercase',
          color: '#E8611A',
          marginBottom: '1.5rem',
          fontWeight: 500
        }}>Doha, Qatar — Est. 2024</p>

        <h1 style={{
          fontFamily: 'Bebas Neue, sans-serif',
          fontSize: 'clamp(5rem, 18vw, 16rem)',
          lineHeight: 0.85,
          color: '#F5ECD7',
          letterSpacing: '0.02em',
          marginBottom: '2rem'
        }}>
          WATAR
        </h1>

        <p style={{
          fontSize: 'clamp(0.85rem, 2vw, 1.1rem)',
          color: '#8C7B6B',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          marginBottom: '3rem',
          fontWeight: 300
        }}>وتر — The art of shawarma</p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#menu" style={{
            background: '#E8611A',
            color: '#0C0B09',
            padding: '1rem 2.5rem',
            fontSize: '0.75rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontWeight: 700,
            textDecoration: 'none',
            transition: 'opacity 0.2s'
          }}
            onMouseEnter={e => e.target.style.opacity = '0.85'}
            onMouseLeave={e => e.target.style.opacity = '1'}
          >View Menu</a>
          <a href="#about" style={{
            border: '1px solid #2C2820',
            color: '#F5ECD7',
            padding: '1rem 2.5rem',
            fontSize: '0.75rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontWeight: 500,
            textDecoration: 'none',
            transition: 'border-color 0.2s'
          }}
            onMouseEnter={e => e.target.style.borderColor = '#E8611A'}
            onMouseLeave={e => e.target.style.borderColor = '#2C2820'}
          >Our Story</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '2.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <span style={{
          fontSize: '0.6rem',
          letterSpacing: '0.3em',
          color: '#8C7B6B',
          textTransform: 'uppercase'
        }}>Scroll</span>
        <div style={{
          width: '1px',
          height: '40px',
          background: 'linear-gradient(to bottom, #E8611A, transparent)',
          animation: 'scrollLine 1.5s ease-in-out infinite'
        }} />
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { opacity: 0; transform: scaleY(0); transform-origin: top; }
          50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
          100% { opacity: 0; transform: scaleY(1); transform-origin: bottom; }
        }
      `}</style>
    </section>
  )
}