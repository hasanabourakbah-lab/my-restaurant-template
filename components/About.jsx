'use client'
export default function About() {
    return (
      <section id="about" style={{
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 6rem)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        alignItems: 'center',
        maxWidth: '1400px',
        margin: '0 auto'
      }} className="about-grid">
        {/* Image */}
        <div style={{ position: 'relative' }}>
          <div style={{
            width: '100%',
            aspectRatio: '3/4',
            background: 'url("https://images.unsplash.com/photo-1561651823-34feb02250e4?w=800&q=80") center/cover no-repeat',
            filter: 'saturate(0.7) contrast(1.1)'
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-1.5rem',
            right: '-1.5rem',
            background: '#E8611A',
            padding: '1.5rem 2rem',
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: '3rem',
            color: '#0C0B09',
            lineHeight: 1
          }}>
            <span style={{ display: 'block', fontSize: '0.7rem', fontFamily: 'Inter', letterSpacing: '0.2em', marginBottom: '0.25rem', fontWeight: 600 }}>SINCE</span>
            2024
          </div>
        </div>
  
        {/* Text */}
        <div>
          <p style={{
            fontSize: '0.7rem',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: '#E8611A',
            marginBottom: '1.5rem',
            fontWeight: 500
          }}>Our Story</p>
  
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(3rem, 6vw, 5.5rem)',
            lineHeight: 0.9,
            color: '#F5ECD7',
            marginBottom: '2rem'
          }}>
            FIRE.<br />MEAT.<br />HERITAGE.
          </h2>
  
          <div style={{
            width: '40px',
            height: '2px',
            background: '#E8611A',
            marginBottom: '2rem'
          }} />
  
          <p style={{
            color: '#8C7B6B',
            lineHeight: 1.9,
            fontSize: '0.95rem',
            marginBottom: '1.5rem',
            fontWeight: 300
          }}>
            Watar was born from a simple obsession — the perfect shawarma. Not the kind you forget. The kind that pulls you back at midnight, the kind your grandfather talked about, the kind that takes three days to marinate and thirty seconds to devour.
          </p>
  
          <p style={{
            color: '#8C7B6B',
            lineHeight: 1.9,
            fontSize: '0.95rem',
            fontWeight: 300
          }}>
            We source our spices directly from the Levant, slow-roast on open vertical flame, and serve in the streets of Doha with no apology and no shortcuts.
          </p>
  
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2rem',
            marginTop: '3rem',
            paddingTop: '2rem',
            borderTop: '1px solid #2C2820'
          }}>
            {[
              { number: '12+', label: 'Spice Blends' },
              { number: '3', label: 'Days Marinated' },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: '3.5rem',
                  color: '#E8611A',
                  lineHeight: 1
                }}>{stat.number}</div>
                <div style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#8C7B6B',
                  marginTop: '0.25rem'
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
  
        <style>{`
          @media (max-width: 768px) {
            .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          }
        `}</style>
      </section>
    )
  }