import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Header({ cartCount }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Correct nav links mapped to actual section IDs
  const navLinks = [
    { name: 'Home',    href: '#home' },
    { name: 'Pages',   href: '#about' },
    { name: 'Menu',    href: '#menu' },
    { name: 'Order',   href: '#order' },
    { name: 'Blog',    href: '#blog' },
    { name: 'Contact', href: '#contact' },
    { name: 'Shop',    href: '#menu' },
  ];

  // Smooth scroll with fixed navbar offset
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const navbarHeight = 80;
      const targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  // Track scroll for navbar style + active section highlight
  useEffect(() => {
    const sectionIds = ['home', 'about', 'features', 'working-hours', 'testimonials', 'stats', 'order', 'menu', 'blog', 'contact'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href) => {
    const id = href.replace('#', '');
    return activeSection === id;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
        isScrolled ? 'glass-effect shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="hover:opacity-90 transition-opacity block py-2"
          >
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-xs font-semibold tracking-wider transition-colors duration-200 relative pb-1 ${
                  isActive(link.href)
                    ? 'text-orange-500'
                    : 'text-slate-200 hover:text-orange-500'
                }`}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-orange-500 rounded-full" />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop Action */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#book"
              onClick={(e) => handleNavClick(e, '#book')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-widest text-white bg-orange-600 hover:bg-orange-700 active:scale-95 transition-all duration-200 rounded-xs uppercase"
            >
              RESERVATION
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-y-0 right-0 z-40 w-64 bg-dark-surface border-l border-slate-800 p-6 shadow-2xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end mb-8">
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-md text-slate-400 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-sm font-semibold tracking-wider transition-colors ${
                isActive(link.href) ? 'text-orange-500' : 'text-slate-300 hover:text-orange-500'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#book"
            onClick={(e) => handleNavClick(e, '#book')}
            className="inline-block text-center px-5 py-3 text-xs font-bold tracking-widest text-white bg-orange-600 hover:bg-orange-700 transition-colors rounded-xs uppercase mt-4"
          >
            RESERVATION
          </a>
        </nav>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-xs"
        />
      )}
    </header>
  );
}
