import React, { useState, useEffect } from 'react';
import {  ArrowRight} from 'lucide-react';

const Intro = ({ onFinish }) => {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [text, setText] = useState('');
 

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onFinish();
    }, 800);
  };

  return (
    <div 
      className={`
        fixed inset-0 z-[100] bg-[#030014] flex flex-col items-center justify-center overflow-hidden transition-all duration-1000 ease-in-out
        ${isFadingOut ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'}
      `}
    >
      
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">

        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-30 animate-blob"></div>
        
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-600 rounded-full blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        
       

        <h1 className="text-5xl md:text-4xl font-bold text-white tracking-tight mb-4 animate-fade-in-up">
          Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">Laporan Praktik Kerja Lapangan </span>
        </h1>

        <div className="h-12 md:h-10 mb-12 flex items-center justify-center">
          <p className="text-gray-400 text-lg md:text-2xl font-light font-mono">
            {text}
          </p>
        </div>

        <div className="animate-fade-in-up flex justify-center" style={{ animationDelay: '1.5s' }}>
          <button 
            onClick={handleStart}
            className="
              group relative flex items-center gap-3 px-8 py-4 
              bg-[#0a0a16] text-white font-bold rounded-full 
              border border-white/20 
              transition-all duration-300 
              hover:bg-purple-600/10 hover:border-purple-500/50 
              hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] 
              active:scale-95
            "
          >
            <span></span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>

      </div>

      
    </div>
  );
};

export default Intro;