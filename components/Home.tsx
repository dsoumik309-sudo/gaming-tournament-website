
import React from 'react';

const Home: React.FC = () => {
  const scrollToTournament = () => {
    document.getElementById('tournament')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Decorative Glows - kept subtle to show background image clearly */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse delay-700"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/50 bg-slate-900/60 backdrop-blur-md text-cyan-400 text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-6 animate-bounce">
          The Arena Awaits
        </div>
        
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
          <span className="block text-slate-100 opacity-90 text-xl md:text-2xl mb-2 tracking-widest font-gamer">AKM-ESPORTS PRESENTS</span>
          <span className="block bg-gradient-to-r from-cyan-400 via-white to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]">
            BATTLE ROYAL LEAGUE
          </span>
        </h1>
        
        <p className="text-slate-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium drop-shadow-md">
          The ultimate competitive gaming experience. Open for passionate gamers. Join a professionally organized tournament and prove your skills on the battlefield.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={scrollToTournament}
            className="group relative px-10 py-5 bg-cyan-500 text-slate-950 font-black text-xl uppercase tracking-widest rounded-sm overflow-hidden transition-all duration-300 hover:scale-105 neon-bg-cyan active:scale-95 w-full sm:w-auto"
          >
            <span className="relative z-10">Register Now</span>
            <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </button>
          
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-5 bg-slate-950/40 backdrop-blur-sm border-2 border-slate-100/30 text-slate-100 font-bold text-xl uppercase tracking-widest rounded-sm transition-all duration-300 hover:border-cyan-400 hover:text-cyan-400 hover:bg-slate-950/60 w-full sm:w-auto"
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Subtle fade to content */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
    </div>
  );
};

export default Home;