
import React, { useState } from 'react';

const faqs = [
  { q: 'Siapa yang cocok ikut program ini?', a: 'Pemula yang ingin jualan produk digital, creator yang ingin punya sistem jualan, atau siapapun yang ingin side income dari internet.' },
  { q: 'Apakah diajarkan cara buat produknya?', a: 'Ya, modul Relevant Product Design akan mengajarkan kamu cara riset dan bikin produk yang beneran dicari orang.' },
  { q: 'Gimana kalau saya tidak bisa ikut Zoom Live?', a: 'Tenang, setiap sesi Zoom akan direkam dan kamu bisa akses rekamannya seumur hidup melalui dashboard member.' },
  { q: 'Apakah ada jaminan pasti untung?', a: 'Kami memberikan framework yang terbukti berhasil, namun hasil akhir tergantung pada praktik dan konsistensi kamu masing-masing.' },
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-12 italic">MASIH RAGU?</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/10 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left p-6 font-bold flex justify-between items-center bg-[#062c26] hover:bg-white/5 transition-colors"
              >
                <span>{faq.q}</span>
                <span className={`text-green-500 text-2xl transform transition-transform ${open === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              {open === i && (
                <div className="p-6 text-gray-400 border-t border-white/10 bg-[#062c26]">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
