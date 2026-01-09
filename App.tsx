
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Tournament from './components/Tournament';
import Rules from './components/Rules';
import Contact from './components/Contact';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'tournament', 'rules', 'contact'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper component for section dividers
  const SectionDivider = () => (
    <div className="relative h-px w-full bg-slate-800/50">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </div>
  );

  return (
    <div className="min-h-screen selection:bg-cyan-500 selection:text-white">
      <Navbar activeSection={activeSection} />
      <main>
        <section id="home">
          <Home />
        </section>

        <SectionDivider />
        
        <section id="about" className="section-gradient relative">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-slate-950/50 to-transparent pointer-events-none"></div>
          <About />
          <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-950/50 to-transparent pointer-events-none"></div>
        </section>

        <SectionDivider />

        <section id="tournament" className="relative">
          <Tournament />
        </section>

        <SectionDivider />

        <section id="rules" className="section-gradient relative">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-slate-950/50 to-transparent pointer-events-none"></div>
          <Rules />
          <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-950/50 to-transparent pointer-events-none"></div>
        </section>

        <SectionDivider />

        <section id="contact" className="relative">
          <Contact />
        </section>
      </main>
      
      <footer className="py-12 bg-slate-950 border-t border-slate-800 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none"></div>
        <div className="relative z-10 space-y-4">
          <p className="text-slate-400 font-bold tracking-widest uppercase text-sm">AKM-Esports</p>
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} All Rights Reserved.</p>
          <div className="w-12 h-0.5 bg-slate-800 mx-auto"></div>
          <p className="text-slate-500 italic text-xs">Battle Royal League - Organized Professionally.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
