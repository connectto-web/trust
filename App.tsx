
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Framework from './components/Framework';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#062c26] text-white selection:bg-green-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Framework />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      
      {/* Sticky Bottom CTA for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 md:hidden z-50 bg-gradient-to-t from-[#062c26] to-transparent">
        <a 
          href="https://lynk.id/a/6010668121/Jjwy78B"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-green-500 hover:bg-green-400 text-[#062c26] font-extrabold py-4 rounded-xl text-center shadow-lg shadow-green-500/20 transform active:scale-95 transition-all"
        >
          DAFTAR BATCH 9 SEKARANG
        </a>
      </div>
    </div>
  );
};

export default App;
