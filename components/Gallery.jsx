'use client'
const images = [
    { src: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80', span: 'tall' },
    { src: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=800&q=80', span: 'normal' },
    { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80', span: 'normal' },
    { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', span: 'wide' },
    { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80', span: 'normal' },
  ]
  
  export default function Gallery() {
    return (
      <section id="gallery" style={{
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 6rem)',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div style={{ marginBottom: '4rem' }}>
          <p style={{
            fontSize: '0.7rem',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: '#E8611A',
            marginBottom: '1rem',
            fontWeight: 500
          }}>The Experience</p>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(3.5rem, 8vw, 7rem)',
            lineHeight: 0.9,
            color: '#F5ECD7'
          }}>GALLERY</h2>
        </div>
  
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'auto',
          gap: '6px'
        }} className="gallery-grid">
          {images.map((img, i) => (
            <div key={i} style={{
              overflow: 'hidden',
              gridColumn: img.span === 'wide' ? 'span 2' : 'span 1',
              gridRow: img.span === 'tall' ? 'span 2' : 'span 1',
              aspectRatio: img.span === 'tall' ? '3/4' : img.span === 'wide' ? '16/7' : '1/1',
            }}>
              <div style={{
                width: '100%',
                height: '100%',
                minHeight: '250px',
                background: `url("${img.src}") center/cover no-repeat`,
                filter: 'saturate(0.6) contrast(1.1)',
                transition: 'filter 0.4s ease, transform 0.4s ease',
                transform: 'scale(1.01)'
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.filter = 'saturate(1) contrast(1)'
                  e.currentTarget.style.transform = 'scale(1.05)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.filter = 'saturate(0.6) contrast(1.1)'
                  e.currentTarget.style.transform = 'scale(1.01)'
                }}
              />
            </div>
          ))}
        </div>
  
        <style>{`
          @media (max-width: 768px) {
            .gallery-grid { grid-template-columns: 1fr 1fr !important; }
          }
        `}</style>
      </section>
    )
  }