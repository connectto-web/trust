
import React, { useState, useEffect } from 'react';

const Pricing: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState<'early' | 'presale' | 'regular' | 'last'>('early');

  useEffect(() => {
    const now = new Date();
    const earlyBirdEnd = new Date('2025-12-27T00:59:00');
    const preSaleEnd = new Date('2026-01-04T23:59:59');
    const regularEnd = new Date('2026-01-11T23:59:59');

    if (now < earlyBirdEnd) setCurrentPhase('early');
    else if (now >= earlyBirdEnd && now < new Date('2026-01-04T23:59:59')) setCurrentPhase('presale');
    else if (now >= new Date('2026-01-05T00:00:00')) setCurrentPhase('regular');
  }, []);

  const getPrice = () => {
    switch(currentPhase) {
      case 'early': return '99RB';
      case 'presale': return '159RB';
      case 'regular': return '199RB';
      default: return '249RB';
    }
  };

  return (
    <section id="pricing" className="py-24 relative bg-[#062c26]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-6xl font-black mb-4 italic uppercase tracking-tighter">Investasi Terbaik Anda</h2>
          <p className="text-gray-400 font-medium">Harga akan naik setiap minggunya. Semakin cepat Anda daftar, semakin hemat investasi Anda.</p>
        </div>

        <div className="grid gap-6">
          {/* Main Pricing Box */}
          <div className="relative bg-gradient-to-br from-green-500 via-green-400 to-green-600 rounded-[3rem] p-1 shadow-[0_20px_60px_-15px_rgba(74,222,128,0.4)] transform hover:scale-[1.01] transition-all">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#062c26] border-2 border-green-500 px-8 py-2 rounded-full text-green-500 text-xs font-black tracking-[0.3em] uppercase">
              {currentPhase === 'early' ? 'HOT DEAL: EARLY BIRD' : 'LIMITED: PRE-SALE'}
            </div>
            
            <div className="bg-[#062c26] rounded-[2.9rem] p-10 md:p-14">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-12">
                  <div className="flex-1">
                    <h3 className="text-3xl font-black mb-4 text-white">T.R.U.S.T SYSTEM BATCH 9</h3>
                    <ul className="space-y-4 mb-8">
                      {[
                        '8x LIVE Zoom Intensive (Eksklusif)',
                        'E-Book: 100+ Ide Produk Digital Viral',
                        'Akses Group Alumni Powerhouse',
                        'Workbook: Content Funneling System',
                        'Support Group Seumur Hidup'
                      ].map((item, i) => (
                        <li key={i} className="flex items-center space-x-3 text-base font-bold">
                          <span className="text-green-500 bg-green-500/10 p-1 rounded">✔</span>
                          <span className="text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="text-center md:text-right border-t md:border-t-0 md:border-l border-white/10 pt-10 md:pt-0 md:pl-14 min-w-[280px]">
                    <div className="text-gray-500 line-through text-xl font-bold mb-2">Rp 249.000</div>
                    <div className="text-6xl md:text-7xl font-black text-green-500 mb-4 tracking-tighter">{getPrice()}</div>
                    <p className="text-xs text-gray-500 font-bold mb-8 uppercase tracking-widest">Sekali Bayar • Akses Rekaman Selamanya</p>
                    <a 
                      href="https://lynk.id/a/6010668121/Jjwy78B" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block w-full bg-green-500 hover:bg-green-400 text-[#062c26] font-black py-6 rounded-2xl text-2xl transition-all shadow-xl shadow-green-500/20 active:scale-95 uppercase"
                    >
                      Daftar Sekarang
                    </a>
                  </div>
               </div>
            </div>
          </div>

          {/* Price Timeline */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {[
              { label: 'Early Bird', price: '99k', date: 'End 27 Des 00:59', active: currentPhase === 'early' },
              { label: 'Pre-Sale', price: '159k', date: '28 Des - 04 Jan', active: currentPhase === 'presale' },
              { label: 'Regular', price: '199k', date: '05 Jan - 11 Jan', active: currentPhase === 'regular' },
              { label: 'Last Minute', price: '249k', date: '12 Jan - 18 Jan', active: currentPhase === 'last' },
            ].map((tier, i) => (
              <div key={i} className={`p-6 rounded-[2rem] border-2 transition-all ${tier.active ? 'border-green-500 bg-green-500/10 scale-105' : 'border-white/5 bg-white/5 opacity-40'} text-center`}>
                <div className={`text-[10px] font-black uppercase mb-2 ${tier.active ? 'text-green-500' : 'text-gray-500'}`}>{tier.label}</div>
                <div className="text-2xl font-black text-white mb-1">{tier.price}</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{tier.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
