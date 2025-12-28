
import React from 'react';

const steps = [
  { id: '1', title: 'Target Audience Mapping', color: 'bg-green-500' },
  { id: '2', title: 'Relevant Product Design', color: 'bg-green-400' },
  { id: '3', title: 'Useful Content System', color: 'bg-green-500' },
  { id: '4', title: 'Sustained Customer Loyalty', color: 'bg-green-400' },
  { id: '5', title: 'Trust Based Advocacy', color: 'bg-green-500' },
];

const Framework: React.FC = () => {
  return (
    <section id="framework" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-glow italic uppercase tracking-tighter text-green-500">T.R.U.S.T SYSTEM</h2>
        </div>

        {/* Visual Roadmap based on the image */}
        <div className="relative mb-24">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 border-t-4 border-dashed border-green-500/20 -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div key={step.id} className={`flex flex-col items-center text-center group ${idx % 2 === 0 ? 'lg:-translate-y-4' : 'lg:translate-y-4'}`}>
                <div className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center text-[#062c26] text-3xl font-black mb-6 shadow-[0_0_30px_rgba(74,222,128,0.3)] group-hover:scale-110 transition-transform cursor-default`}>
                  {step.id}
                </div>
                <h3 className="text-xl font-black leading-tight text-white group-hover:text-green-400 transition-colors px-4">
                  {step.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Boxes directly from the image */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* YANG KAMU DAPATKAN */}
          <div className="bg-white rounded-[2.5rem] p-10 text-[#062c26] shadow-2xl transform hover:scale-[1.01] transition-all">
            <h4 className="text-4xl font-black mb-1 leading-none uppercase">YANG KAMU DAPATKAN:</h4>
            <p className="text-sm font-bold opacity-70 mb-8 italic">(System & tools yang kamu gunakan)</p>
            <ul className="space-y-5">
              {[
                'Alur T.R.U.S.T System yang terstruktur',
                'Panduan menentukan target audience',
                'Framework menyusun produk relevan',
                'Useful Content system',
                'Sistem loyalty & advocacy pasca beli'
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-4 font-bold text-lg">
                  <span className="flex-shrink-0 w-7 h-7 bg-green-500 rounded flex items-center justify-center text-white text-sm">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* YANG KAMU HASILKAN */}
          <div className="bg-[#062c26] border-4 border-white/10 rounded-[2.5rem] p-10 text-white shadow-2xl transform hover:scale-[1.01] transition-all">
            <h4 className="text-4xl font-black mb-1 leading-none uppercase">YANG KAMU HASILKAN:</h4>
            <p className="text-sm font-bold text-gray-500 mb-8 italic">(Hasil nyata yang dituju)</p>
            <ul className="space-y-5">
              {[
                'Audience yang tepat dan percaya',
                'Produk yang realistis untuk dijual',
                'Traffic yang berujung pembelian',
                'Pembeli pertama yang siap repeat order',
                '1 JT pertama dari produk digital'
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-4 font-bold text-lg">
                  <span className="flex-shrink-0 w-7 h-7 bg-green-500/20 text-green-500 border border-green-500/30 rounded flex items-center justify-center text-sm">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center">
            <p className="text-green-500 font-black text-xl uppercase italic tracking-widest">
              PROGRAM BERJALAN SELAMA 1 BULAN - 2X ZOOM PER MINGGU (Senin & Jumat)
            </p>
        </div>
      </div>
    </section>
  );
};

export default Framework;
