import React from 'react';
import chef1 from '../assets/eee64fb903dfd10209d393dece263f4355ba3091.png';
import chef2 from '../assets/62485cac5040bd4e41de3c697f080b5264676949.png';
import chef3 from '../assets/2eb9e86e9298042371bcaa2a28fade595d3798a6.png';

const sectionsData = [
  {
    id: 'about',
    tag: 'ABOUT US',
    title: 'We Invite You to Visit Our Coffee House',
    desc: 'Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.',
    btnText: 'READ MORE',
    image: chef1,
    imageAlt: 'Professional chef carefully plating a gourmet dish',
    imgRight: true,
  },
  {
    id: 'quality',
    tag: 'COFFEE MENU',
    title: 'Quality Kava Beans',
    desc: 'Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.',
    btnText: 'READ MORE',
    image: chef2,
    imageAlt: 'Chef preparing artisanal coffee and roasting beans',
    imgRight: false,
  },
  {
    id: 'recipes',
    tag: 'OUR TEAM',
    title: 'Use the Tips & Recipes of Our Baristas',
    desc: 'Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius. Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec ut. Sagittis vestibulum at quis non massa netus.',
    btnText: 'READ MORE',
    image: chef3,
    imageAlt: 'Barista checking espresso quality with ok sign',
    imgRight: true,
  },
];

export default function AlternatingSections() {
  return (
    <section id="about" className="py-20 bg-dark-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-32">
        {sectionsData.map((sec, idx) => (
          <div
            key={sec.id}
            className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
              sec.imgRight ? '' : 'lg:flex-row-reverse'
            }`}
          >
            {/* Text Column */}
            <div className="flex-1 space-y-6 text-left">
              <span className="text-xs font-bold tracking-widest text-orange-500 uppercase border-b border-orange-500 pb-1">
                {sec.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
                {sec.title}
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-light font-body">
                {sec.desc}
              </p>
              <div className="pt-2">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center px-6 py-3 text-xs font-bold tracking-widest text-white bg-orange-600 hover:bg-orange-700 active:scale-95 transition-all duration-200 uppercase rounded-xs"
                >
                  {sec.btnText}
                </a>
              </div>
            </div>

            {/* Image Column */}
            <div className="flex-1 w-full relative group">
              {/* Gold borders mimicking premium framing */}
              <div className="absolute -inset-2 border border-orange-500/20 rounded-md group-hover:scale-[1.01] transition-transform duration-300 pointer-events-none" />
              <div className="absolute inset-0 bg-orange-600/10 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="overflow-hidden rounded-md border border-slate-800 shadow-2xl">
                <img
                  src={sec.image}
                  alt={sec.imageAlt}
                  className="w-full h-[300px] sm:h-[400px] object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>

              {/* Decorative accent element */}
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-r-2 border-b-2 border-orange-500/40 rounded-br-lg pointer-events-none" />
              <div className="absolute -top-4 -left-4 w-12 h-12 border-l-2 border-t-2 border-orange-500/40 rounded-tl-lg pointer-events-none" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
