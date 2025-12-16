import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('#biodata');
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  const navItems = [
    { id: '#biodata', label: 'Biodata' },
    { id: '#sejarah', label: 'Sejarah' },
    { id: '#visi-misi', label: 'Visi Misi' },
    { id: '#projects', label: 'Project' },
    { id: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      if (isMenuOpen) {
        setIsMenuOpen(false);
      }

      const sections = navItems.map(item => document.querySelector(item.id));
      const scrollPos = window.scrollY + 150; 

      sections.forEach(section => {
        if (section && section.offsetTop <= scrollPos && (section.offsetTop + section.offsetHeight) > scrollPos) {
          setActiveTab(`#${section.id}`);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMenuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsMenuOpen(false);
    setActiveTab(id);

    const element = document.querySelector(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav 
      ref={navRef}
      className={`
        fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/5
        ${isScrolled || isMenuOpen ? 'bg-[#030014]/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}
      `}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">

        <a href="#biodata" onClick={(e) => handleNavClick(e, '#biodata')} className="flex items-center gap-2 group">
          <div className="bg-purple-600 p-1.5 rounded-lg group-hover:shadow-[0_0_15px_#9333ea] transition-all duration-300">
            <Zap size={20} className="text-white fill-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
          
          </span>
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.id}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`
                text-sm font-medium transition-all duration-300 relative
                ${activeTab === item.id ? 'text-white' : 'text-gray-400 hover:text-white'}
              `}
            >
              {item.label}
              <span className={`
                absolute -bottom-1 left-0 w-full h-0.5 bg-purple-500 rounded-full transition-transform duration-300 origin-left
                ${activeTab === item.id ? 'scale-x-100' : 'scale-x-0'}
              `}></span>
            </a>
          ))}
        </div>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white focus:outline-none p-2"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div className={`
        md:hidden absolute top-full left-0 w-full bg-[#030014] border-b border-white/10 shadow-2xl overflow-hidden transition-all duration-300 ease-in-out
        ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
      `}>
        <div className="flex flex-col p-6 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.id}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`
                text-lg font-medium transition-colors block py-2
                ${activeTab === item.id ? 'text-purple-400' : 'text-gray-400 hover:text-white'}
              `}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;