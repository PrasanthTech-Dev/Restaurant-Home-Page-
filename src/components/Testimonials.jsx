import React, { useState } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    text: "Absolutely amazing food and service! The ambiance is perfect for both romantic dinners and family gatherings. Every dish is crafted with passion and precision.",
    rating: 5,
    name: "Sarah Mitchell",
    role: "Food Blogger",
    color: "#f59e0b",
  },
  {
    text: "The best dining experience I've had in years. The quality of ingredients is outstanding and the staff makes you feel like royalty. Highly recommended!",
    rating: 4,
    name: "James Carter",
    role: "Business Man",
    color: "#f87171",
  },
  {
    text: "From the moment you walk in, you can feel the warmth and dedication. The coffee is exceptional and the pastries are divine. A true gem of a restaurant!",
    rating: 5,
    name: "Emily Thompson",
    role: "Chef & Influencer",
    color: "#f472b6",
  },
];

export default function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section id="testimonials" className="py-24 bg-dark-deep border-b border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold tracking-widest text-orange-500 uppercase border-b border-orange-500 pb-1">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-wide pt-2">
            What Our Guests Say
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto pt-2 font-body">
            We take pride in delivering exceptional dining experiences. Here's what some of our valued guests have to say about their visit.
          </p>
        </div>

        {/* Desktop grid layout / Mobile slide transition */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center transition-all duration-500 mt-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`glass-card p-8 pt-12 rounded-lg border transition-all duration-300 cursor-pointer relative ${
                activeSlide === idx 
                  ? 'border-orange-500 shadow-lg shadow-orange-500/5 -translate-y-1' 
                  : 'border-slate-800 hover:border-slate-700'
              }`}
              onClick={() => setActiveSlide(idx)}
            >
              {/* Quote Mark absolute at the top border */}
              <div 
                className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center bg-[#090d10] border border-slate-800/80 shadow-md"
                style={{ 
                  color: t.color,
                }}
              >
                <Quote className="w-5 h-5 fill-current rotate-180" />
              </div>

              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed mb-6 font-body">
                "{t.text}"
              </p>

              {/* Rating stars */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-4 h-4" 
                    style={{
                      fill: i < t.rating ? t.color : 'transparent',
                      color: i < t.rating ? t.color : `${t.color}33`
                    }}
                  />
                ))}
              </div>

              {/* Client Info */}
              <div className="border-t border-slate-800/85 pt-4">
                <h4 className="text-sm font-bold tracking-wider text-white">{t.name}</h4>
                <p className="text-[10px] sm:text-xs text-slate-500 font-medium tracking-widest mt-1 uppercase">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Indicators for interactive selection */}
        <div className="flex justify-center items-center gap-3 mt-12">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none ${
                activeSlide === idx ? 'w-8 bg-orange-500' : 'w-2.5 bg-slate-700 hover:bg-slate-600'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
