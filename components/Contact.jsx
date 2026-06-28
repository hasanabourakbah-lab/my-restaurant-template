export default function Contact() {
    return (
      <section id="contact" style={{
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 6rem)',
        background: '#0f0e0c'
      }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'start'
        }} className="contact-grid">
  
          {/* Left */}
          <div>
            <p style={{
              fontSize: '0.7rem',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: '#E8611A',
              marginBottom: '1rem',
              fontWeight: 500
            }}>Find Us</p>
            <h2 style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(3rem, 6vw, 5rem)',
              lineHeight: 0.9,
              color: '#F5ECD7',
              marginBottom: '3rem'
            }}>COME<br />EAT.</h2>
  
            {[
              { label: 'Location', value: 'Al Wakrah, Doha, Qatar' },
              { label: 'Hours', value: 'Sun–Thu 12PM–2AM\nFri–Sat 12PM–3AM' },
              { label: 'Phone', value: '+974 0000 0000' },
              { label: 'Instagram', value: '@watar.qa' },
            ].map(item => (
              <div key={item.label} style={{
                marginBottom: '2rem',
                paddingBottom: '2rem',
                borderBottom: '1px solid #2C2820'
              }}>
                <p style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: '#E8611A',
                  marginBottom: '0.5rem',
                  fontWeight: 500
                }}>{item.label}</p>
                <p style={{
                  color: '#F5ECD7',
                  fontSize: '0.95rem',
                  fontWeight: 300,
                  whiteSpace: 'pre-line'
                }}>{item.value}</p>
              </div>
            ))}
          </div>
  
          {/* Right - Map placeholder */}
          <div>
            <div style={{
              width: '100%',
              aspectRatio: '4/3',
              background: '#1A1814',
              border: '1px solid #2C2820',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '2rem',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'repeating-linear-gradient(0deg, transparent, transparent 40px, #2C2820 40px, #2C2820 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, #2C2820 40px, #2C2820 41px)',
                opacity: 0.3
              }} />
              <div style={{ textAlign: 'center', position: 'relative' }}>
                <div style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: '1.2rem',
                  color: '#E8611A',
                  letterSpacing: '0.2em',
                  marginBottom: '0.5rem'
                }}>AL WAKRAH</div>
                <div style={{
                  fontSize: '0.7rem',
                  color: '#8C7B6B',
                  letterSpacing: '0.2em'
                }}>DOHA, QATAR</div>
              </div>
            </div>
  
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" style={{
              display: 'block',
              border: '1px solid #2C2820',
              color: '#F5ECD7',
              padding: '1rem',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              textAlign: 'center',
              transition: 'border-color 0.2s, color 0.2s'
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#E8611A'
                e.currentTarget.style.color = '#E8611A'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#2C2820'
                e.currentTarget.style.color = '#F5ECD7'
              }}
            >Open in Google Maps →</a>
          </div>
        </div>
  
        <style>{`
          @media (max-width: 768px) {
            .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          }
        `}</style>
      </section>
    )
  }