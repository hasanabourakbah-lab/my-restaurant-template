'use client'
import { useState } from 'react'

const menuData = {
  Shawarma: [
    { name: 'Classic Chicken', arabic: 'دجاج كلاسيك', desc: 'Marinated 48hrs, garlic sauce, pickles, fresh tomato', price: 'QAR 28' },
    { name: 'Lamb & Beef Mix', arabic: 'لحم مشكل', desc: 'Slow-roasted mixed meat, tahini, sumac onions', price: 'QAR 35' },
    { name: 'Spicy Shatta', arabic: 'شطة حارة', desc: 'Chicken, house shatta sauce, jalapeño, crispy onion', price: 'QAR 30' },
    { name: 'Watar Special', arabic: 'خاص وتر', desc: 'The signature — ask the staff what\'s in it', price: 'QAR 42' },
  ],
  Sides: [
    { name: 'Garlic Fries', arabic: 'بطاطس بالثوم', desc: 'Double-fried, house garlic sauce, parsley', price: 'QAR 18' },
    { name: 'Fattoush', arabic: 'فتوش', desc: 'Crispy bread, fresh herbs, pomegranate dressing', price: 'QAR 22' },
    { name: 'Hummus Plate', arabic: 'حمص', desc: 'Stone-ground chickpea, olive oil, paprika', price: 'QAR 20' },
  ],
  Drinks: [
    { name: 'Jallab', arabic: 'جلاب', desc: 'Rose water, grape juice, pine nuts, crushed ice', price: 'QAR 15' },
    { name: 'Tamarind', arabic: 'تمر هندي', desc: 'House-made, served cold', price: 'QAR 12' },
    { name: 'Mint Lemonade', arabic: 'ليمون نعناع', desc: 'Fresh squeezed, Moroccan mint', price: 'QAR 14' },
  ]
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState('Shawarma')

  return (
    <section id="menu" style={{
      padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 6rem)',
      background: '#0f0e0c'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '4rem' }}>
          <p style={{
            fontSize: '0.7rem',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: '#E8611A',
            marginBottom: '1rem',
            fontWeight: 500
          }}>What We Serve</p>
          <h2 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(3.5rem, 8vw, 7rem)',
            lineHeight: 0.9,
            color: '#F5ECD7'
          }}>THE MENU</h2>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex',
          gap: '0',
          marginBottom: '3rem',
          borderBottom: '1px solid #2C2820'
        }}>
          {Object.keys(menuData).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              background: 'none',
              border: 'none',
              padding: '0.75rem 2rem',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 600,
              cursor: 'pointer',
              color: activeTab === tab ? '#E8611A' : '#8C7B6B',
              borderBottom: activeTab === tab ? '2px solid #E8611A' : '2px solid transparent',
              marginBottom: '-1px',
              transition: 'color 0.2s'
            }}>{tab}</button>
          ))}
        </div>

        {/* Items */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1px',
          background: '#2C2820'
        }}>
          {menuData[activeTab].map((item, i) => (
            <div key={i} style={{
              background: '#1A1814',
              padding: '2rem',
              transition: 'background 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#201E19'}
              onMouseLeave={e => e.currentTarget.style.background = '#1A1814'}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '0.5rem'
              }}>
                <h3 style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: '1.4rem',
                  color: '#F5ECD7',
                  letterSpacing: '0.05em'
                }}>{item.name}</h3>
                <span style={{
                  color: '#E8611A',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  marginLeft: '1rem'
                }}>{item.price}</span>
              </div>
              <p style={{
                fontSize: '0.75rem',
                color: '#E8611A',
                marginBottom: '0.75rem',
                fontFamily: 'serif',
                opacity: 0.7
              }}>{item.arabic}</p>
              <p style={{
                color: '#8C7B6B',
                fontSize: '0.85rem',
                lineHeight: 1.6,
                fontWeight: 300
              }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}