import React from 'react';
import { CONTENTS } from '../constants';

const ContentSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="space-y-4 mb-20">
        <h2 className="text-4xl md:text-5xl font-black text-white">
          Experiência <span className="text-amber-500 italic">Cine</span> Ilimitada
        </h2>
        <div className="flex justify-center">
          <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
            Todos os Canais Liberados em 4K
          </span>
        </div>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
          Mergulhe em um universo de entretenimento com a maior biblioteca 4K do Brasil.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CONTENTS.map((item) => (
          <div key={item.id} className="glass-card group p-10 rounded-[2.5rem] text-left transition-all hover:bg-amber-500/5 hover:border-amber-500/20 hover:-translate-y-2 duration-500">
            <div className="w-16 h-16 bg-zinc-900/80 border border-zinc-800 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-500 group-hover:border-amber-400 transition-all duration-500">
              <i className={`fas ${item.icon} text-3xl text-amber-500 group-hover:text-black transition-colors`}></i>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
            <p className="text-zinc-500 leading-relaxed text-base group-hover:text-zinc-300 transition-colors">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentSection;