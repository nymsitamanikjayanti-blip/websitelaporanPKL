import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import VisionMission from './components/VisionMission';
import Projects from './components/Projects';
import Contact from './components/Contact';

import Background from './components/Background';
import Intro from './components/Intro';

const App = () => {
  const [showIntro, setShowIntro] = useState(true);

  // Kunci scroll saat intro aktif
  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : 'auto';
  }, [showIntro]);

  return (
    <>
      {showIntro && <Intro onFinish={() => setShowIntro(false)} />}
      <div className="min-h-screen relative font-sans text-gray-200 selection:bg-purple-500 selection:text-white">
        <Background />
        <Navbar />
        <main>
          <Hero />
          <History />
          <VisionMission />
          <Projects />
          <Contact />
        </main>
       
      </div>
    </>
  );
};

export default App;