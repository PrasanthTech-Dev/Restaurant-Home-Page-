import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import newsletterBg from '../assets/a90b200725f423e27713e9c7bc70ff7249cab753.png';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <section
      id="blog"
      className="relative bg-cover bg-bottom bg-no-repeat"
      style={{
        backgroundImage: `url(${newsletterBg})`,
        minHeight: '220px',
      }}
    >
      {/* Dark overlay — stronger on left, fades to right */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(10,14,18,0.92) 40%, rgba(10,14,18,0.55) 75%, rgba(10,14,18,0.25) 100%)',
        }}
      />

      {/* Top & bottom border lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

      {/* Content — left aligned */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 flex flex-col justify-center"
        style={{ minHeight: '220px' }}
      >
        <div className="max-w-xl text-left">
          {/* Label */}
          <span className="text-[11px] font-bold tracking-[0.2em] text-white uppercase mb-2 block">
            NEWS LETTER
          </span>
          {/* Orange horizontal line */}
          <div className="w-10 h-[3px] bg-orange-500 mb-6" />

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide mb-4 leading-tight">
            Subscribe Our Newsletter
          </h2>

          {/* Description */}
          <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed mb-6 max-w-md font-body">
            Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec ut.
          </p>

          {/* Form or Success */}
          {status === 'success' ? (
            <div className="flex items-center gap-3 text-white animate-fade-in">
              <CheckCircle2 className="w-6 h-6 text-orange-500 shrink-0" />
              <span className="text-sm font-semibold tracking-wide">Thank you for subscribing!</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex items-stretch gap-3 w-full max-w-md"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Type here"
                required
                className="flex-1 bg-[#152528] text-white placeholder-slate-400 text-sm px-4 py-3 rounded-lg outline-none border border-slate-700/50 focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/60 transition-all"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all duration-200 rounded-lg shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
