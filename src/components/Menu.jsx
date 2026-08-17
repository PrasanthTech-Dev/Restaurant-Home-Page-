import React from 'react';
import img1 from '../assets/3cdc8d6e3ee2933506e617fb35f66f270ec66628.png';
import img2 from '../assets/ab03f2763d7e4b0ef58806733e68277f8ea7ed0c.png';
import img3 from '../assets/676e17c847d4a6b31265a3c37fcd993a7c22dbc9.png';

const menuItems = [
  {
    image: img1,
    title: 'Spaghetti Bolognese',
    desc: 'Time: 20 – 25 Minutes | Serves: 2',
    price: '$14.90',
    oldPrice: '$16.50',
  },
  {
    image: img2,
    title: 'Crispy Gourmet Burger',
    desc: 'Time: 15 – 20 Minutes | Serves: 1',
    price: '$12.50',
    oldPrice: '$13.20',
  },
  {
    image: img3,
    title: 'Garden Fresh Salad',
    desc: 'Time: 10 – 12 Minutes | Serves: 2',
    price: '$9.75',
    oldPrice: '$11.00',
  },
];

export default function Menu({ onOrder }) {
  return (
    <section
      id="menu"
      style={{ backgroundColor: '#0b0d11', padding: '72px 0' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

        {/* ── Section Header ── */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          {/* Small label with lines */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '14px' }}>
            <div style={{ width: '32px', height: '1.5px', backgroundColor: '#e07b39' }} />
            <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.2em', color: '#e07b39', textTransform: 'uppercase' }}>
              Menu
            </span>
            <div style={{ width: '32px', height: '1.5px', backgroundColor: '#e07b39' }} />
          </div>

          <h2 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: '800', color: '#ffffff', marginBottom: '16px', letterSpacing: '0.01em' }}>
            Explore Our Foods
          </h2>

          <p style={{ color: '#8d9199', fontSize: '13.5px', lineHeight: '1.8', maxWidth: '580px', margin: '0 auto', fontWeight: '300' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dolor vitae nunc varius facilisis eget cras sit semper enim. Turpis aliquet at ac eu donec. Sagittis vestibulum at quis non massa netus tristique.
          </p>
        </div>

        {/* ── 3 Cards ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}>
          {menuItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#13161c',
                borderRadius: '10px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid rgba(255,255,255,0.06)',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(224,123,57,0.3)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Image */}
              <div style={{ width: '100%', height: '240px', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>

              {/* Card Body */}
              <div style={{ padding: '20px 22px 22px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {/* Title */}
                <h3 style={{ color: '#e07b39', fontSize: '16px', fontWeight: '700', margin: 0 }}>
                  {item.title}
                </h3>

                {/* Description */}
                <p style={{ color: '#8d9199', fontSize: '12.5px', fontWeight: '300', margin: 0, lineHeight: '1.6' }}>
                  {item.desc}
                </p>

                {/* Price Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
                  <span style={{ color: '#e07b39', fontSize: '18px', fontWeight: '800' }}>
                    {item.price}
                  </span>
                  <span style={{ color: '#555c66', fontSize: '13px', textDecoration: 'line-through', fontWeight: '400' }}>
                    {item.oldPrice}
                  </span>
                </div>

                {/* Order Button */}
                <div style={{ marginTop: '8px' }}>
                  <button
                    onClick={() => onOrder(item.title)}
                    style={{
                      backgroundColor: '#e07b39',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '5px',
                      padding: '9px 22px',
                      fontSize: '11px',
                      fontWeight: '700',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      transition: 'background 0.2s, transform 0.15s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#c96b2c'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#e07b39'}
                    onMouseDown={e => e.currentTarget.style.transform = 'scale(0.96)'}
                    onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
