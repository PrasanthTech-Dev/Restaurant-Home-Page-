import React from 'react';

const statsData = [
  { number: '1287', label: 'VISITORS DAILY', isPlusOrange: true },
  { number: '578', label: 'DELIVERIES MONTHLY', isPlusOrange: false },
  { number: '1440', label: 'POSITIVE FEEDBACK', isPlusOrange: true },
  { number: '40', label: 'AWARDS AND HONORS', isPlusOrange: false },
];

export default function Stats() {
  return (
    <section id="stats" className="py-20 bg-dark-deep border-b border-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {statsData.map((stat, idx) => (
            <div key={idx} className="text-center space-y-3">
              {/* Stat Value */}
              <div className="text-4xl sm:text-5xl font-extrabold tracking-wider text-white font-display">
                {stat.number}
                <span className={stat.isPlusOrange ? "text-orange-500 font-bold" : "text-white font-bold"}>
                  +
                </span>
              </div>
              
              {/* Stat Label */}
              <div className="text-[10px] sm:text-xs font-bold tracking-widest text-slate-100 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
