
import React from 'react';

const Tournament: React.FC = () => {
  const details = [
    { title: 'Match Type', value: 'SOLO, DUO, SQUAD', icon: '👥' },
    { title: 'Prize Pool', value: 'Rs. 1,00,000/-', sub: '(Depends on Entry Fee)', icon: '🏆' },
    { title: 'Schedule', value: '10th February 2026', icon: '📅' },
    { title: 'Platform', value: 'Android Only', icon: '📱' },
  ];

  const entryFees = [200, 250, 300, 350, 400, 450, 500];

  return (
    <div className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tighter inline-block border-b-4 border-cyan-500 pb-2">
          Tournament Details
        </h2>
        <p className="text-slate-400 mt-6 text-lg">BATTLE ROYAL LEAGUE Season 1</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {details.map((detail, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 p-8 rounded-xl flex flex-col items-center text-center transition-all hover:bg-slate-800/50">
            <span className="text-4xl mb-4">{detail.icon}</span>
            <h3 className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-2">{detail.title}</h3>
            <p className="text-xl font-black text-white font-gamer leading-tight">{detail.value}</p>
            {detail.sub && <p className="text-xs text-slate-500 mt-1">{detail.sub}</p>}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-cyan-500/30 rounded-2xl p-8 md:p-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 transform translate-x-1/4 -translate-y-1/4">
          <div className="w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]"></div>
        </div>

        <div className="relative z-10">
          <h3 className="text-2xl md:text-3xl font-black mb-8 text-center uppercase tracking-tight text-white">Entry Fee Options</h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            {entryFees.map((fee) => (
              <div 
                key={fee} 
                className="px-6 py-4 bg-slate-800 border border-slate-700 rounded-lg transition-all duration-300 hover:scale-110 hover:border-cyan-400 hover:text-cyan-400 cursor-default"
              >
                <span className="text-xl font-black">Rs. {fee}/-</span>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center p-8 bg-cyan-500/5 rounded-xl border border-cyan-500/20 max-w-xl mx-auto">
            <p className="text-cyan-400 font-bold text-lg mb-4 italic">"The bigger the pool, the bigger the glory."</p>
            <p className="text-slate-400 text-sm">
              Multiple entry tiers are designed to accommodate all levels of competition. Select the tier that fits your squad's ambition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tournament;
