
import React from 'react';

const Rules: React.FC = () => {
  const ruleCategories = [
    {
      title: 'General Rules',
      icon: '📋',
      items: [
        'All players must use their own Free Fire account.',
        'No hacks, mods, scripts, or third-party apps. If caught, the team/player will be disqualified immediately.',
        'Only mobile devices are allowed. Emulator is not permitted.',
        'Players must join the room on time. Late entry may result in disqualification.',
        'Tournament organizer’s decision will be final and binding.'
      ]
    },
    {
      title: 'Team Rules',
      icon: '👥',
      items: [
        'Team format: Squad (Official match format).',
        'Each squad can have maximum 4 players (1 optional substitute if allowed).',
        'Team name must be appropriate (no abusive or offensive names).',
        'No player can play for more than one team.'
      ]
    },
    {
      title: 'Match Rules',
      icon: '🗺️',
      items: [
        'Game Mode: Custom Room.',
        'Map: Bermuda / Purgatory / Kalahari / Alpine.',
        'Loot will be default unless mentioned otherwise.',
        'All matches will start at the scheduled time.',
        'Leaving the match intentionally will be counted as a loss.'
      ]
    },
    {
      title: 'Gameplay Rules',
      icon: '⚔️',
      items: [
        'Grenades, Gloo Walls, and all in-game weapons are allowed.',
        'Teaming with other squads is strictly prohibited.',
        'Abusing bugs or glitches is not allowed.',
        'Stream sniping or sharing room ID publicly is not permitted.'
      ]
    }
  ];

  return (
    <div className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tighter inline-block border-b-4 border-cyan-500 pb-2">
          Tournament Rules
        </h2>
        <p className="text-slate-400 mt-6 text-lg max-w-2xl mx-auto">
          Read carefully to ensure a fair and competitive environment for everyone. Failure to comply will result in penalties.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {ruleCategories.map((category, idx) => (
          <div 
            key={idx} 
            className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:border-cyan-500/30 group"
          >
            <div className="bg-slate-800 px-6 py-4 border-b border-slate-700 flex items-center gap-3">
              <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{category.icon}</span>
              <h3 className="font-black uppercase tracking-widest text-cyan-400 font-gamer text-lg">
                {category.title}
              </h3>
            </div>
            
            <div className="p-8 space-y-4">
              {category.items.map((item, itemIdx) => (
                <div key={itemIdx} className="flex gap-4 group/item">
                  <div className="flex-shrink-0 mt-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/60 shadow-[0_0_8px_rgba(34,211,238,0.5)] group-hover/item:bg-cyan-400 group-hover/item:scale-125 transition-all"></div>
                  </div>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed group-hover/item:text-white transition-colors">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-red-950/20 border border-red-500/30 rounded-2xl p-8 max-w-4xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-red-600"></div>
        <div className="flex items-center gap-4 text-red-500 mb-4">
          <span className="text-3xl">⚠️</span>
          <h3 className="text-xl font-black uppercase tracking-tighter font-gamer">Fair Play Commitment</h3>
        </div>
        <p className="text-slate-400 text-sm md:text-base italic leading-relaxed">
          AKM-Esports maintains a zero-tolerance policy towards cheating and toxic behavior. By participating in the Battle Royal League, you agree to uphold the spirit of sportsmanship. All matches are monitored by officials.
        </p>
      </div>
    </div>
  );
};

export default Rules;
