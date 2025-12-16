import React from 'react';

const Hero = () => {
  return (
    <section
      id="biodata"
      className="min-h-screen flex items-center justify-center relative z-10 pt-20 pb-0"
    >
      <div className="container mx-auto px-6">

        

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">

          {/* Foto */}
          <div className="relative">
            <div className="absolute inset-0 bg-purple-500/30 blur-2xl rounded-full"></div>
            <img
              src="./public/UJIAN.jpg"
              alt="Foto Siswa"
              className="relative z-10 w-52 h-52 md:w-64 md:h-64 object-cover rounded-3xl border border-white/20 shadow-xl"
            />
          </div>

          {/* Biodata */}
          <div className="text-left text-gray-300 text-base md:text-xl space-y-4">
            <p>
              <span className="text-gray-400 w-28 inline-block">Nama</span> :
              <span className="text-white font-medium ml-2">
                Nyoman Sita Manikjayanti
              </span>
            </p>
            <p>
              <span className="text-gray-400 w-28 inline-block">Kelas</span> :
              <span className="text-white font-medium ml-2">XI RPL 1</span>
            </p>
            <p>
              <span className="text-gray-400 w-28 inline-block">NIS</span> :
              <span className="text-white font-medium ml-2">7055</span>
            </p>
            <p>
              <span className="text-gray-400 w-28 inline-block">No Absen</span> :
              <span className="text-white font-medium ml-2">31</span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
