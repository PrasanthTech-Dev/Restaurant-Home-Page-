import React, { useState } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonialsData = [
  {
    text: "Lorem ipsum dolor sit amet consectetur. Suspendisse aliquet tellus adipiscing condimentum donec blandit. Dignissim nunc facilisi pretium id molestie lectus duis.",
    rating: 4,
    name: "John",
    role: "Business Man",
    color: "#f59e0b", // Yellow/Orange
  },
  {
    text: "Lorem ipsum dolor sit amet consectetur. Suspendisse aliquet tellus adipiscing condimentum donec blandit. Dignissim nunc facilisi pretium id molestie lectus duis.",
    rating: 4,
    name: "John",
    role: "Business Man",
    color: "#f87171", // Coral/Red
  },
  {
    text: "Lorem ipsum dolor sit amet consectetur. Suspendisse aliquet tellus adipiscing condimentum donec blandit. Dignissim nunc facilisi pretium id molestie lectus duis.",
    rating: 4,
    name: "John",
    role: "Business Man",
    color: "#f472b6", // Pink
  },
];

export default function Features() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section id="features" className="py-24 bg-dark-deep border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Title */}
        <div className="max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <span className="text-xs font-bold tracking-widest text-white uppercase mb-2">
            FEATURES
          </span>
          {/* Orange horizontal line */}
          <div className="w-10 h-[3px] bg-orange-500 mb-6" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-wide mb-6">
            Why people choose us?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto font-body">
            Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.
          </p>
        </div>

        {/* Testimonial Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center transition-all duration-500 mt-8">
          {testimonialsData.map((t, idx) => (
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
          {testimonialsData.map((_, idx) => (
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
