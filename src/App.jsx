import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AlternatingSections from './components/AlternatingSections';
import Features from './components/Features';
import WorkingHours from './components/WorkingHours';
import Stats from './components/Stats';
import OrderApp from './components/OrderApp';
import Menu from './components/Menu';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { ShoppingBag } from 'lucide-react';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [toastMessage, setToastMessage] = useState(null);

  const handleOrder = (itemName) => {
    setCartCount((prev) => prev + 1);
    setToastMessage(`Added ${itemName} to cart!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-dark-deep text-slate-100 selection:bg-orange-600 selection:text-white antialiased relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 bg-orange-600 border border-orange-500 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-bounce">
          <ShoppingBag className="w-5 h-5 text-white" />
          <span className="text-xs font-bold tracking-widest uppercase">{toastMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Header cartCount={cartCount} />

      {/* Main Content */}
      <main>
        {/* Hero Banner */}
        <Hero />

        {/* Alternating Highlights: About Us, Quality Beans, Recipes */}
        <AlternatingSections />

        {/* Highlighted Features / Choose Us */}
        <Features />

        {/* Parallax Timing Schedule Banner */}
        <WorkingHours />



        {/* Milestone Stats Counter */}
        <Stats />

        {/* App Showcase App Order */}
        <OrderApp onOrder={handleOrder} />

        {/* Filterable Gourmet Menu Grid */}
        <Menu onOrder={handleOrder} />

        {/* Interactive Subscribe Section */}
        <Newsletter />
      </main>

      {/* Footnote Columns & Social links */}
      <Footer />
    </div>
  );
}

export default App;
