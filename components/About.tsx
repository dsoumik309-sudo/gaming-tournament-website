
import React from 'react';

const About: React.FC = () => {
  const games = [
    { 
      name: 'FREE FIRE', 
      description: 'Ultimate survival shooter.', 
      color: 'text-red-600', 
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Garena_logo.svg/1024px-Garena_logo.svg.png'
    },
    { 
      name: 'BGMI', 
      description: 'The battle royale of India.', 
      color: 'text-orange-500', 
      logoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6A7p8P5G17V0o_D3-Jp7n_N-7VvB6k5q-pw&s'
    },
    { 
      name: 'E-FOOTBALL', 
      description: 'Digital football simulation.', 
      color: 'text-yellow-400', 
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/EFootball_Logo.svg/1200px-EFootball_Logo.svg.png'
    },
  ];

  return (
    <div className="py-32 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tighter inline-block border-b-4 border-cyan-500 pb-2">
          About The League
        </h2>
        <p className="text-slate-400 text-lg max-w-3xl mx-auto mt-6">
          Founded by <span className="text-cyan-400 font-bold">AKM-Esports</span>, our goal is to bridge the gap between amateur play and professional competition. 
          We create a welcoming, motivating, and highly professional platform for gamers to shine.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {games.map((game, index) => (
          <div 
            key={index} 
            className="bg-slate-900/40 backdrop-blur-sm p-8 rounded-2xl border border-slate-800 transition-all duration-500 hover:border-cyan-500/50 hover:bg-slate-900/70 hover:-translate-y-3 group flex flex-col items-center text-center shadow-lg"
          >
            <div className="h-32 w-full mb-8 flex items-center justify-center overflow-hidden">
              <img 
                src={game.logoUrl} 
                alt={`${game.name} Logo`}
                className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              />
            </div>
            <h3 className={`text-2xl font-black mb-3 font-gamer tracking-tighter ${game.color} drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]`}>
              {game.name}
            </h3>
            <div className="w-12 h-1 bg-slate-800 mb-4 group-hover:w-20 group-hover:bg-cyan-500 transition-all duration-500"></div>
            <p className="text-slate-400 font-medium leading-relaxed">
              {game.description}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[100px] pointer-events-none"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-black mb-8 uppercase tracking-tight text-white font-gamer">
              Who Can Participate?
            </h3>
            <ul className="space-y-6">
              {[
                { label: 'Beginners', text: 'Fresh players looking for their first competitive experience.' },
                { label: 'College Students', text: 'Represent your institution and build your esports legacy.' },
                { label: 'Open For All', text: 'No matter your skill level, the arena is open for your team.' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-5">
                  <div className="flex-shrink-0 mt-1.5">
                    <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,1)]"></div>
                  </div>
                  <div>
                    <span className="font-black text-cyan-400 text-lg block uppercase tracking-wide">{item.label}</span>
                    <span className="text-slate-400 text-base leading-relaxed">{item.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center items-center">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-slate-800 group shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" 
                alt="Gaming competition" 
                className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-105 group-hover:opacity-80 group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40 group-hover:bg-slate-950/10 transition-all duration-300">
                <div className="px-6 py-3 border-2 border-cyan-400/50 backdrop-blur-md rounded-sm bg-slate-900/30">
                  <span className="text-cyan-400 font-black text-2xl uppercase tracking-[0.25em] drop-shadow-lg">JOIN THE ELITE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
