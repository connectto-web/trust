
import React from 'react';

const Benefits: React.FC = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
              Program Belajar Intensif <span className="text-green-500">Selama 1 Bulan</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Bukan sekadar video tutorial yang ditinggal begitu saja. Di sini kamu akan dibimbing langsung oleh mentor berpengalaman.
            </p>
            
            <div className="space-y-6">
              {[
                { title: '2x LIVE Zoom Per Minggu', desc: 'Setiap Senin & Jumat malam. Tanya jawab langsung tanpa batas.', icon: '📹' },
                { title: 'Materi Step-by-Step', desc: 'Kurikulum dirancang dari fundamental hingga advance.', icon: '📚' },
                { title: 'Community Support', desc: 'Grup khusus untuk diskusi dan networking sesama creator.', icon: '🤝' },
                { title: 'Tugas Terstruktur', desc: 'Langsung praktik setiap sesi untuk memastikan kamu paham.', icon: '✍️' }
              ].map((benefit, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="text-3xl">{benefit.icon}</div>
                  <div>
                    <h4 className="font-bold text-lg text-white">{benefit.title}</h4>
                    <p className="text-gray-400">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
             <div className="absolute -inset-4 bg-green-500/10 rounded-3xl blur-2xl"></div>
             <div className="relative bg-gradient-to-br from-white/10 to-white/5 border border-white/20 p-10 rounded-3xl backdrop-blur-xl">
                <div className="space-y-8">
                   <div className="flex justify-between items-center border-b border-white/10 pb-4">
                      <span className="font-bold">Next Intake</span>
                      <span className="text-green-400 font-bold">19 Jan 2026</span>
                   </div>
                   <div className="flex justify-between items-center border-b border-white/10 pb-4">
                      <span className="font-bold">Total Sesi</span>
                      <span className="text-green-400 font-bold">8+ Zoom Live</span>
                   </div>
                   <div className="flex justify-between items-center border-b border-white/10 pb-4">
                      <span className="font-bold">Durasi</span>
                      <span className="text-green-400 font-bold">4 Minggu</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="font-bold">Level</span>
                      <span className="text-green-400 font-bold">Beginner Friendly</span>
                   </div>
                </div>
                <div className="mt-10 bg-green-500 p-6 rounded-2xl text-[#062c26] text-center">
                   <p className="text-sm font-bold uppercase tracking-widest mb-1">Pre-Sale Price</p>
                   <p className="text-4xl font-black">Rp 159.000</p>
                   <p className="text-xs mt-2 opacity-80 font-bold">Hemat 50%+ dari harga reguler</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
