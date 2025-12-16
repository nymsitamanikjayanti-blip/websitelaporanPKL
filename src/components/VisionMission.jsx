import React from 'react';
import { Globe, Target, CheckCircle2 } from 'lucide-react';

const VisionMission = () => {
  return (
    <section id="visi-misi" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Visi <span className="text-purple-500">Misi BTW Edutech</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Komitmen BTW Edutech dalam mencetak generasi unggul dan berdaya saing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* VISI */}
          <div className="group relative p-8 rounded-3xl overflow-hidden bg-gradient-to-br from-purple-900/80 to-[#0a0a16] border border-purple-500/30 shadow-2xl hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-500">
            <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-purple-300 group-hover:scale-110 transition-transform duration-300">
                <Globe size={32} />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                Visi BTW Edutech
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Menjadi lembaga pendidikan dan pelatihan terdepan dalam mempersiapkan
                generasi pemenang untuk Indonesia Maju 2045.
              </p>
            </div>
          </div>

          {/* MISI */}
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-white/20 transition-colors duration-300">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 text-blue-400">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-6">
              Misi BTW Edutech
            </h3>

            <ul className="space-y-4">
              {[
                "Menyelenggarakan bimbingan belajar seleksi masuk PTN, PTK, ASN, TNI, dan Polri.",
                "Mengelola kursus dan pelatihan kerja di bidang teknologi digital dan industri.",
                "Membangun karakter profesional dan berintegritas melalui penguatan soft skills."
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-300 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
