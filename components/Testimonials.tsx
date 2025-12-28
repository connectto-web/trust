
import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-glow italic uppercase tracking-tighter text-green-500">TESTIMONI T.R.U.S.T SYSTEM</h2>
          <p className="text-gray-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Mereka sama seperti kamu, mulai dari NOL juga, belajar tiap malam sampai akhirnya bisa mendapatkan hasil seperti ini
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Card 1 - 10JT Pertama (Image 1 reference) */}
          <div className="bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-sm">
            <div className="p-8 space-y-8">
                {/* Mock Dashboard */}
                <div className="bg-white rounded-3xl p-6 text-[#062c26] shadow-xl">
                   <div className="flex justify-between items-center mb-6">
                      <span className="text-xs font-bold text-gray-400">Lifetime Sales (IDR)</span>
                      <span className="bg-green-500/10 text-green-600 text-[10px] font-black px-2 py-1 rounded">LIVE</span>
                   </div>
                   <div className="text-4xl font-black mb-2">10,096,504</div>
                   <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-[75%]"></div>
                   </div>
                </div>
                {/* Chat Message */}
                <div className="flex space-x-3">
                   <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center font-bold text-[#062c26]">S1</div>
                   <div className="flex-1 bg-green-500/10 border border-green-500/20 p-5 rounded-3xl rounded-tl-none">
                      <p className="text-sm font-bold text-white leading-relaxed">
                        "Bang furqan, mau sharing, alhamdulillah saya dapat 10jt pertama saya lewat produk digital, dalam kurun waktu 50 hari, saya mulai jualan online di tgl 3 juni, skrg 23 juli udah dapat 10jt pertama. Alhamdulillah..."
                      </p>
                   </div>
                </div>
            </div>
          </div>

          {/* Card 2 - 40JT Progress (Image 2 reference) */}
          <div className="bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-sm">
            <div className="p-8 space-y-8">
                {/* Mock Dashboard */}
                <div className="bg-[#062c26] border border-white/10 rounded-3xl p-6 shadow-xl">
                   <div className="flex justify-between items-center mb-6">
                      <span className="text-xs font-bold text-gray-500 italic">Total Lifetime Sales</span>
                      <div className="flex space-x-1">
                        {[1,2,3,4].map(i => <div key={i} className="w-3 h-3 bg-green-500/20 rounded-sm"></div>)}
                      </div>
                   </div>
                   <div className="text-4xl font-black text-green-500 mb-2">40,224,555</div>
                   <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Stabil 10JT Per Bulan</p>
                </div>
                {/* Chat Message */}
                <div className="flex flex-row-reverse space-x-3 space-x-reverse">
                   <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">S2</div>
                   <div className="flex-1 bg-white/5 border border-white/10 p-5 rounded-3xl rounded-tr-none">
                      <p className="text-sm font-medium text-gray-300 leading-relaxed">
                        "Kak aku mau laporannn, udah tembus 40 juta per hari ini hihi. Alhamdulillah stabil 10jt/bulan ini masuk bulan ke 4, tadi pagi mulai beraniin naikan harga 2x lipat dari sebelumnya."
                      </p>
                   </div>
                </div>
            </div>
          </div>

          {/* Card 3 - 7JT Recehan (Image 1 reference) */}
          <div className="bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-sm">
            <div className="p-8 space-y-8">
                <div className="bg-white rounded-3xl p-6 text-[#062c26] shadow-xl">
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase">Views</div>
                        <div className="text-2xl font-black">15,500</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase">Clicks</div>
                        <div className="text-2xl font-black text-green-600">8,847</div>
                      </div>
                   </div>
                   <div className="mt-6 pt-6 border-t border-gray-100">
                      <div className="text-[10px] font-bold text-gray-400 uppercase">Sales Value</div>
                      <div className="text-3xl font-black">7,615,512</div>
                   </div>
                </div>
                <div className="flex space-x-3">
                   <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center font-bold text-green-500">S3</div>
                   <div className="flex-1 bg-green-500/10 border border-green-500/20 p-5 rounded-3xl rounded-tl-none">
                      <p className="text-sm font-bold text-white leading-relaxed">
                        "Alhamdulillah kak, sedang menuju ke 10 juta pertama 🙏🙏 meskipun jualan produk recehan. Niche saya AI kak. Apa kak Furqan masih mau bimbing untuk niche AI?"
                      </p>
                   </div>
                </div>
            </div>
          </div>

          {/* Card 4 - Custom GPT (Image 3 reference) */}
          <div className="bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-sm">
            <div className="p-8 space-y-8">
                <div className="bg-[#10b981] rounded-3xl p-6 text-white shadow-xl flex items-center justify-between">
                   <div>
                      <div className="text-xs font-bold opacity-80 uppercase mb-1">Lifetime Sales</div>
                      <div className="text-3xl font-black italic">1,480,136</div>
                   </div>
                   <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">🤖</div>
                </div>
                <div className="flex flex-row-reverse space-x-3 space-x-reverse">
                   <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs uppercase">Progress</div>
                   <div className="flex-1 bg-white/5 border border-white/10 p-5 rounded-3xl rounded-tr-none">
                      <p className="text-sm font-medium text-gray-300 leading-relaxed italic">
                        "launching tanggal 29 agustus kemarin... setelah ngulik ngulik prodig, ternyata bikin custom gpt lagi yg bisa bikin konten grafis."
                      </p>
                   </div>
                </div>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center">
            <p className="text-green-500 font-black text-xl md:text-2xl uppercase italic tracking-[0.2em]">
              PROGRAM BERJALAN SELAMA 1 BULAN - 2X ZOOM PER MINGGU (Senin & Jumat)
            </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
