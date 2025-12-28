
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center space-x-2 mb-6">
          <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center font-bold text-[#062c26]">T</div>
          <span className="font-extrabold text-xl tracking-tighter">T.R.U.S.T SYSTEM</span>
        </div>
        <p className="text-gray-500 text-sm mb-8">
          Presented by Furqan - Skillforcuan. <br />
          Helping creators master digital products since 2023.
        </p>
        <div className="flex justify-center space-x-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
          <a href="#" className="hover:text-green-500">Terms & Conditions</a>
          <a href="#" className="hover:text-green-500">Privacy Policy</a>
          <a href="#" className="hover:text-green-500">Contact Us</a>
        </div>
        <div className="mt-8 text-[10px] text-gray-600">
          © 2025 T.R.U.S.T SYSTEM. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
