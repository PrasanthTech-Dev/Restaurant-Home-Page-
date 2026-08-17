import React from 'react';
import workingHoursBg from '../assets/07340043021ac027af4cdca963565809ed595318.png';

export default function WorkingHours() {
  return (
    <section 
      id="working-hours"
      className="relative py-28 bg-cover bg-center bg-no-repeat bg-attachment-fixed"
      style={{ 
        backgroundImage: `linear-gradient(to right, rgba(8, 12, 15, 0.5), rgba(8, 12, 15, 0.75)), url('${workingHoursBg}')` 
      }}
    >
      {/* Borders */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Left Text */}
          <div className="flex-1 text-left space-y-6">
            <span className="text-xs font-bold tracking-widest text-orange-500 uppercase border-b border-orange-500 pb-1">
              RESERVATION
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight font-display">
              Working Hours
            </h2>
            <div className="flex items-center gap-6 pt-4">
              <a
                href="#book"
                className="inline-flex items-center justify-center px-6 py-3 text-xs font-bold tracking-widest text-white bg-orange-600 hover:bg-orange-700 active:scale-95 transition-all duration-200 uppercase rounded-xs"
              >
                BOOK A TABLE
              </a>
              <a
                href="#contact"
                className="inline-flex items-center text-xs font-bold tracking-widest text-white hover:text-orange-500 transition-colors duration-200 uppercase"
              >
                CONTACT US
              </a>
            </div>
          </div>

          {/* Right Cards Container */}
          <div className="flex-1 w-full max-w-sm bg-dark-surface/90 border border-slate-800/80 backdrop-blur-md rounded-lg p-10 sm:p-12 shadow-2xl flex flex-col justify-center items-center gap-10 text-center relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-orange-500/5 rounded-full blur-xl pointer-events-none" />
            
            {/* Row 1 */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-white tracking-wide">Sunday to Tuesday</h3>
              <p className="text-slate-400 text-sm font-medium tracking-wide">09:00 AM - 10.00 PM</p>
            </div>
            
            {/* Row 2 */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-white tracking-wide">Friday to Saturday</h3>
              <p className="text-slate-400 text-sm font-medium tracking-wide">09:00 AM - 10.00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
