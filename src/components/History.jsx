import React from 'react';

const History = () => {
  const milestones = [
    { 
      year: '2018', 
      desc: 'Berdiri  di Denpasar, Bali di bawah PT Bina Taruna Wiratama (BTW). BTW bermula sebagai Bimbel Kedinasan yang digagas oleh beberapa alumni Sekolah Kedinasan yang berprofesi sebagai birokrat dan pengajar.'
    },
    { 
      year: '2019', 
      desc: 'Pembukaan cabang pertama di Magelang sebagai awal ekspansi Bimbel BTW.​'
    },
    { 
      year: '2020', 
      desc: 'Munculnya Pandemi Covid 19 mendorong inovasi platform pembelajaran melalui aplikasi belajar Smart BTW & pengembangan e-LMS Office BTW, membuka akses belajar digital.'
    },
    { 
      year: '2021', 
      desc: 'Perluasan cabang dengan membuka 5 cabang baru di Gianyar, Singaraja, Mengwi, Tegal, dan Palu.'
    },
    { 
      year: '2022', 
      desc: 'Smart BTW Transformasi menjadi BTW Edutech, platform berbasis teknologi dengan Asesmen Minat Bakat, Drilling System, & Analisis Peluang Lulus. Pembukaan 7 cabang baru di Negara, Amlapura, Malang, Semarang, Surakarta, Bekasi, dan Lampung.'
    },
     { 
      year: '2023', 
      desc: 'Bimbel BTW bertransformasi menjadi BTW academy dengan menghadirkan layanan kursus dan pelatihan bidang teknologi Digital. Pembukaan 2 cabang baru di Metro dan Tanjung Selor.'
    },
     { 
      year: '2024', 
      desc: 'BTW Academy mengembangkan sistem pengelolaan bagi hasil pada 15 cabang bimbel. Pembukaan 6 cabang baru di Surabaya, Kendari, Tomohon, Gorontalo, Malinau, dan Banjar.'
    },
     { 
      year: '2025', 
      desc: 'PT BTW mengambangkan skema bisnis Waralaba untuk menjangkau lebih banyak siswa di seluruh Indonesia. Memprakarsai pendirian Asosiasi Instruktur Teknologi Digital Indonesia (AITDI) sebagai wadah bagi para instruktur untuk berbagi ilmu dan inovasi dalam dunia pendidikan digital.'
    },
  ];

  return (
    <section id="sejarah" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">

          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Sejarah <span className="text-purple-500">BTW Edutech</span>
            </h2>
          </div>
          
          <div className="space-y-12">
            {milestones.map((item, index) => (
              <div 
                key={index} 
                className="flex flex-col md:flex-row gap-4 md:gap-16 items-start group border-b border-white/5 pb-12 last:border-0 last:pb-0"
              >

                <div className="w-full md:w-32 flex-shrink-0 md:text-right">
                  <span className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 group-hover:from-purple-300 group-hover:to-pink-400 transition-all duration-300 drop-shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                    {item.year}
                  </span>
                </div>

                <div className="flex-1">
                  <p className="text-gray-400 text-lg leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default History;