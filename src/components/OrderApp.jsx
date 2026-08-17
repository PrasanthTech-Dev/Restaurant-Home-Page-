import React from 'react';
import bannerBg from '../assets/ad4f4cf66f3e44249c94bc286783076653b9d4f7.png';
import phoneLeft from '../assets/Group 1000002280.png';
import phoneRight from '../assets/Group 1000002279.png';

export default function OrderApp({ onOrder }) {
  return (
    <section 
      id="order" 
      className="relative min-h-[540px] lg:h-[600px] flex items-center bg-[#080c0f] overflow-visible py-16 lg:py-0 border-b border-slate-950 z-20"
    >
      {/* Background Banner Wrapper - 100% width, 70% height, shifted upwards to leave space at bottom */}
      <div 
        className="absolute top-[10%] bottom-[20%] left-0 right-0 z-0 pointer-events-none"
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(9, 13, 16, 0.95) 45%, rgba(9, 13, 16, 0.4) 75%), url(${bannerBg})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full overflow-visible">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 overflow-visible">
          
          {/* Left Content Column */}
          <div className="flex-1 text-left space-y-6 lg:pr-8 py-8 z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-wide leading-tight font-display max-w-lg">
              Simple Way To <br className="hidden md:inline" />Order Your Foods
            </h2>
            
            {/* Badges Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              {/* Google Play Button */}
              <a
                href="#download"
                className="flex items-center gap-3 bg-white hover:bg-slate-100 px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg transform hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.6 2.3c-.2.2-.4.6-.4 1.1v17.3c0 .5.2.9.4 1.1l.1.1 9.8-9.8v-.2L3.7 2.2l-.1.1z" fill="url(#google-play-a)"/>
                  <path d="M16.8 15.5l-3.3-3.3v-.4l3.3-3.3.1.1 3.9 2.2c1.1.6 1.1 1.7 0 2.4l-3.9 2.2-.1.1z" fill="url(#google-play-b)"/>
                  <path d="M13.6 12.2L3.7 22.1c.3.3.9.3 1.5 0l11.6-6.6-3.2-3.3z" fill="url(#google-play-c)"/>
                  <path d="M13.6 11.8l3.2-3.2L5.2 2c-.6-.3-1.2-.3-1.5 0l9.9 9.8z" fill="url(#google-play-d)"/>
                  <defs>
                    <linearGradient id="google-play-a" x1="12.7" y1="21.7" x2="3.1" y2="12.1" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#00a0e9"/>
                      <stop offset="1" stopColor="#0089cf"/>
                    </linearGradient>
                    <linearGradient id="google-play-b" x1="20" y1="12" x2="6.6" y2="12" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#fed800"/>
                      <stop offset="1" stopColor="#fcb800"/>
                    </linearGradient>
                    <linearGradient id="google-play-c" x1="10.8" y1="16.3" x2="3.8" y2="23.3" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#ea3e26"/>
                      <stop offset="1" stopColor="#d92d24"/>
                    </linearGradient>
                    <linearGradient id="google-play-d" x1="3.8" y1=".7" x2="10.8" y2="7.7" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#31a343"/>
                      <stop offset="1" stopColor="#2c943b"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="text-left">
                  <p className="text-[8px] text-slate-500 font-bold uppercase tracking-wider leading-none">GET IT ON</p>
                  <p className="text-xs font-extrabold text-black tracking-wide mt-0.5">Google Play</p>
                </div>
              </a>

              {/* Apple Store Button */}
              <a
                href="#download"
                className="flex items-center gap-3 bg-white hover:bg-slate-100 px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg transform hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5 text-black fill-current" viewBox="0 0 24 24">
                  <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
                </svg>
                <div className="text-left">
                  <p className="text-[8px] text-slate-500 font-bold uppercase tracking-wider leading-none">GET IT ON</p>
                  <p className="text-xs font-extrabold text-black tracking-wide mt-0.5">Apple Store</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Phone Mockups Column with Overflow */}
          <div className="flex-1 flex justify-center items-center relative w-full lg:h-[480px] overflow-visible">
            <div className="relative flex items-center justify-center w-full max-w-lg h-full overflow-visible">
              {/* Left Phone (offset upwards) */}
              <img 
                src={phoneLeft} 
                alt="Menu Screen" 
                className="w-[180px] sm:w-[220px] lg:w-[245px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-10 transform -translate-y-4 lg:-translate-y-6" 
              />
              {/* Right Phone (offset downwards) */}
              <img 
                src={phoneRight} 
                alt="Details Screen" 
                className="w-[180px] sm:w-[220px] lg:w-[245px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-20 -ml-10 mt-6 sm:-ml-12 sm:mt-10 lg:-ml-14 lg:mt-16" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
