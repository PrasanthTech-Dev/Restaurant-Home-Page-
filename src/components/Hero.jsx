import React from 'react';
import heroBg from '../assets/Hero img.png';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Invisible anchor for RESERVATION button */}
      <span id="book" className="absolute top-0" />
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 scale-105"
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(8, 12, 15, 0.45), rgba(8, 12, 15, 0.65)), url('${heroBg}')` 
        }}
      />

      {/* Decorative Top/Bottom Gradients */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-dark-deep to-transparent opacity-85" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-dark-deep to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Decorative Top Accent Line */}
        <div className="w-12 h-[3px] bg-orange-500 mb-4" />

        {/* Subtitle from image */}
        <p className="text-xs sm:text-sm font-bold tracking-widest text-white uppercase mb-6 font-display">
          HELLO, NEW FRIEND
        </p>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-widest text-white leading-tight uppercase mb-10 font-display">
          RESERVE YOUR TABLE
        </h1>

        {/* Buttons from image */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href="#book"
            className="px-6 py-3 text-xs font-bold tracking-widest text-white border border-white hover:bg-white hover:text-dark-deep transition-all duration-300 uppercase rounded-xs"
          >
            BOOK A TABLE
          </a>
          <a
            href="#menu"
            className="px-6 py-3 text-xs font-bold tracking-widest text-white hover:text-orange-500 transition-colors duration-300 uppercase rounded-xs"
          >
            OPEN MENU
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute left-1/2 transform -translate-x-1/2 bottom-8 hidden lg:flex flex-col items-center gap-2">
        <div className="w-[1px] h-10 bg-slate-500 animate-pulse" />
      </div>
    </section>
  );
}
