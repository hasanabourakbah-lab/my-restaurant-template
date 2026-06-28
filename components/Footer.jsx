'use client'
export default function Footer() {
    return (
      <footer style={{
        padding: '3rem clamp(1.5rem, 6vw, 6rem)',
        borderTop: '1px solid #2C2820',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        <div>
          <div style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: '1.5rem',
            color: '#F5ECD7',
            letterSpacing: '0.1em'
          }}>WATAR</div>
          <div style={{
            fontSize: '0.65rem',
            color: '#8C7B6B',
            letterSpacing: '0.2em',
            marginTop: '0.25rem'
          }}>وتر — AL WAKRAH, DOHA</div>
        </div>
  
        <div style={{
          display: 'flex',
          gap: '2rem'
        }}>
          {['Instagram', 'TikTok', 'Talabat'].map(link => (
            <a key={link} href="#" style={{
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#8C7B6B',
              textDecoration: 'none',
              transition: 'color 0.2s'
            }}
              onMouseEnter={e => e.target.style.color = '#E8611A'}
              onMouseLeave={e => e.target.style.color = '#8C7B6B'}
            >{link}</a>
          ))}
        </div>
  
        <div style={{
          fontSize: '0.65rem',
          color: '#8C7B6B',
          letterSpacing: '0.1em'
        }}>© 2024 Watar. All rights reserved.</div>
      </footer>
    )
  }