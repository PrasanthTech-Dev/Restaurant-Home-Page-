import React from 'react';
import logoImg from '../assets/logo.png';

export default function Logo({ className = "", imgClassName = "h-18 md:h-22" }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img 
        src={logoImg} 
        alt="TasteNest" 
        className={`${imgClassName} w-auto object-contain transition-all duration-300`}
      />
    </div>
  );
}
