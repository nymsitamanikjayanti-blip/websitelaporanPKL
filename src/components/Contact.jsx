import React from 'react';
import { Mail, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-1/3 h-full bg-gradient-to-l from-purple-900/20 to-transparent pointer-events-none -z-10"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-[#0a0a16]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Contact
          </h2>

          {/* EMAIL */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20">
              <Mail size={20} />
            </div>
            <p className="text-gray-300 text-sm md:text-base">
              nymsitamnkjynti@gmail.com
            </p>
          </div>

          {/* PHONE */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20">
              <Phone size={20} />
            </div>
            <p className="text-gray-300 text-sm md:text-base">
              +62 895 3600 70389
            </p>
          </div>

          {/* COPYRIGHT */}
          <p className="text-gray-500 text-xs md:text-sm border-t border-white/10 pt-6">
            © {new Date().getFullYear()} Sita Jayanti. All rights reserved.
          </p>

        </div>
      </div>
    </section>
  );
};

export default Contact;
