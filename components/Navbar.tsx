
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#062c26]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center font-bold text-[#062c26]">T</div>
            <span className="font-extrabold text-xl tracking-tighter">T.R.U.S.T SYSTEM</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#framework" className="hover:text-green-400 transition-colors">Framework</a>
            <a href="#testimonials" className="hover:text-green-400 transition-colors">Testimoni</a>
            <a href="#pricing" className="hover:text-green-400 transition-colors">Harga</a>
          </div>
          <a 
            href="https://lynk.id/a/6010668121/Jjwy78B"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-400 text-[#062c26] px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105"
          >
            Join Batch 9
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
