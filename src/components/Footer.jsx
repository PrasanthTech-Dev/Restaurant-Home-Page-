import React, { useState } from 'react';
import Logo from './Logo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSuccess(true);
    setEmail('');
    setTimeout(() => setSuccess(false), 3000);
  };

  const socialLinks = [
    {
      label: 'Facebook',
      href: '#',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
        </svg>
      ),
    },
    {
      label: 'Twitter',
      href: '#',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: '#',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: '#',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
        </svg>
      ),
    },
  ];

  return (
    <footer id="contact" style={{ backgroundColor: '#111318' }} className="pt-14 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

        {/* 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] gap-10 mb-12 items-stretch">

          {/* ── Col 1: Logo + Description + Social ── */}
          <div className="flex flex-col justify-between h-full min-h-[220px] text-left">
            <div className="space-y-6">
              <a href="#home" className="inline-block">
                <Logo imgClassName="h-12 md:h-14" />
              </a>
              <p style={{ color: '#b0b6bf', fontSize: '12.5px', lineHeight: '1.8', maxWidth: '320px' }}>
                Lorem ipsum dolor sit amet consectetur. Tristique cursus morbi nibh nec et vulputate. Turpis tortor nisi imperdiet quis accumsan. Ligula netus amet leo ultricies. Neque venenatis magnis amet eget sagittis leo enim.
              </p>
            </div>

            {/* Social Icons — solid white circles with orange icons */}
            <div className="flex items-center gap-3 pt-6">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    color: '#e07b39',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Col 2: Opening Restaurant ── */}
          <div className="space-y-5 text-left flex flex-col justify-start">
            <h3 style={{ color: '#ffffff', fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Opening Restaurent
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'Sa - We: 09 :00am - 10:00pm',
                'Thu - We: 09 :00am - 10:00pm',
                'Friday Closed',
              ].map((item) => (
                <li key={item} style={{ fontSize: '12.5px', color: '#b0b6bf', fontWeight: '300', whiteSpace: 'nowrap' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: User Link ── */}
          <div className="space-y-5 text-left flex flex-col justify-start">
            <h3 style={{ color: '#ffffff', fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              User Link
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['About Us', 'Contact Us', 'Order Delivery', 'Payment & Tax', 'Terms of Services'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, '')}`}
                    style={{ color: '#b0b6bf', fontSize: '12.5px', fontWeight: '300', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e07b39'}
                    onMouseLeave={e => e.currentTarget.style.color = '#b0b6bf'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Contact Us + Subscribe ── */}
          <div className="flex flex-col justify-between h-full min-h-[220px] text-left">
            <div className="space-y-5">
              <h3 style={{ color: '#ffffff', fontSize: '13px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Contact Us
              </h3>
              <p style={{ color: '#b0b6bf', fontSize: '12.5px', lineHeight: '1.8', fontWeight: '300' }}>
                543 Country Club Ave,<br />
                NC 27587, London, UK<br />
                +1257 6541120
              </p>
            </div>

            <div className="pt-6">
              {success ? (
                <p style={{ color: '#e07b39', fontSize: '12px', fontWeight: '700' }}>Subscribed successfully!</p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center w-full max-w-[280px] bg-white rounded-lg p-1.5 shadow-md"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    className="flex-1 bg-transparent text-slate-800 placeholder-slate-400 text-xs px-3 py-2 outline-none border-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all duration-200 rounded-md shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.07)', marginBottom: '24px' }} />

        {/* Copyright */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', fontSize: '11.5px', color: '#6b7280' }}>
          <p>© {new Date().getFullYear()} TasteNest Restaurant. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#privacy" style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#d4d8de'}
              onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}>Privacy Policy</a>
            <a href="#terms" style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#d4d8de'}
              onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}>Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
