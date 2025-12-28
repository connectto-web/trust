
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isEarlyBird, setIsEarlyBird] = useState(true);

  useEffect(() => {
    // Early Bird ends Dec 27 at 00:59
    const earlyBirdEnd = new Date('2025-12-27T00:59:00');
    
    const timer = setInterval(() => {
      const now = new Date();
      let difference = earlyBirdEnd.getTime() - now.getTime();
      
      if (difference <= 0) {
        setIsEarlyBird(false);
        // If Early Bird is over, target Pre-Sale end (Jan 4)
        const preSaleEnd = new Date('2026-01-04T23:59:59');
        difference = preSaleEnd.getTime() - now.getTime();
      } else {
        setIsEarlyBird(true);
      }

      if (difference <= 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-green-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 bg-green-500/10 border border-green-500/30 px-4 py-2 rounded-full text-green-400 text-sm font-bold mb-8 animate-pulse">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span>INTAKE 19 JANUARI 2026 - BATCH 9</span>
        </div>

        <h1 className="text-4xl md:text-8xl font-black leading-[0.95] mb-8 text-glow tracking-tighter uppercase italic">
          <span className="text-white block mb-2">HENTIKAN</span>
          <span className="text-green-500 block mb-2">TEBAK-TEBAKAN!</span>
          <span className="text-2xl md:text-4xl block mt-4 normal-case font-extrabold tracking-tight text-white/90">
            Contek <span className="text-green-500 italic">T.R.U.S.T System</span>: Cara Paling Masuk Akal Meraih 1 Juta Pertama Dari Produk Digital.
          </span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
          Berhenti membuang waktu dengan strategi "hit and run". Saatnya bangun <span className="text-white font-bold">aset digital</span> yang menghasilkan profit konsisten menggunakan framework yang sudah divalidasi ratusan creator.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-14">
          <a 
            href="https://lynk.id/a/6010668121/Jjwy78B"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto bg-green-500 hover:bg-green-400 text-[#062c26] text-xl font-black px-14 py-7 rounded-2xl shadow-[0_0_50px_rgba(74,222,128,0.3)] transform hover:-translate-y-2 transition-all uppercase tracking-tight"
          >
            SAYA MAU PECAH TELUR SEKARANG!
          </a>
        </div>

        {/* Countdown Timer */}
        <div className="max-w-md mx-auto bg-white/5 border border-white/10 p-7 rounded-[2.5rem] backdrop-blur-xl shadow-2xl relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[10px] font-black px-4 py-1 rounded-full animate-bounce">
            PROMO TERBATAS!
          </div>
          <p className="text-[10px] font-black text-green-500 mb-5 uppercase tracking-[0.3em]">
            {isEarlyBird ? 'HARGA EARLY BIRD (99RB) BERAKHIR DALAM:' : 'HARGA PRE-SALE (159RB) BERAKHIR DALAM:'}
          </p>
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'HARI', value: timeLeft.days },
              { label: 'JAM', value: timeLeft.hours },
              { label: 'MENIT', value: timeLeft.minutes },
              { label: 'DETIK', value: timeLeft.seconds },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center bg-[#062c26] border border-white/5 py-4 rounded-2xl">
                <span className="text-3xl md:text-4xl font-black text-white tabular-nums">{String(item.value).padStart(2, '0')}</span>
                <span className="text-[9px] uppercase text-gray-500 font-black mt-1 tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Indicator */}
      <div className="max-w-5xl mx-auto px-4 mt-24 text-center">
        <div className="inline-flex flex-col md:flex-row items-center justify-center gap-6 bg-white/5 border border-white/10 p-4 rounded-3xl backdrop-blur-sm">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map(i => (
              <img key={i} src={`https://i.pravatar.cc/100?u=v${i}`} className="w-10 h-10 rounded-full border-2 border-[#062c26]" alt="Student" />
            ))}
          </div>
          <p className="text-sm font-bold text-gray-300">
            Daftar Batch 9 Sekarang & Join <span className="text-green-500">500+ Alumni</span> yang sudah praktek!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
