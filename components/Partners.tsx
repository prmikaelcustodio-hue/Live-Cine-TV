
import React from 'react';

const Partners: React.FC = () => {
  return (
    <section className="py-20 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-zinc-500 mb-12">
          Parceria com os melhores aplicativos do mercado
        </h3>
        
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-60 hover:opacity-100 transition-all duration-500">
          {/* PlaySim Logo Style */}
          <div className="flex flex-col items-center gap-2 group cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-xl flex items-center justify-center border border-zinc-600 shadow-lg group-hover:border-orange-500 transition-colors">
                <i className="fas fa-play text-xl text-orange-500"></i>
              </div>
              <span className="text-2xl font-black tracking-tighter text-white group-hover:text-orange-500 transition-colors">
                PLAY<span className="text-zinc-400 group-hover:text-white transition-colors">SIM</span>
              </span>
            </div>
          </div>
          
          {/* Assist+ Logo Style */}
          <div className="flex flex-col items-center gap-2 group cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#4c1d95] rounded-xl flex items-center justify-center border border-purple-500/30 shadow-lg group-hover:scale-110 transition-transform">
                <i className="fas fa-plus text-xl text-yellow-400"></i>
              </div>
              <span className="text-2xl font-black tracking-tight text-white group-hover:text-yellow-400 transition-colors uppercase">
                Assist<span className="text-purple-400 group-hover:text-white">+</span>
              </span>
            </div>
          </div>

          {/* VIZZION Play Logo Style */}
          <div className="flex flex-col items-center gap-2 group cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-black rounded-xl flex items-center justify-center border border-blue-500/30 shadow-lg group-hover:border-blue-400 transition-colors">
                <div className="relative">
                   <i className="fas fa-play text-blue-500 text-lg"></i>
                   <i className="fas fa-circle-notch absolute -inset-1 text-blue-300 opacity-30 animate-spin-slow"></i>
                </div>
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="text-2xl font-black tracking-tight text-white group-hover:text-blue-400 transition-colors uppercase">
                  VIZZION
                </span>
                <span className="text-[10px] font-bold text-blue-500 self-end tracking-widest uppercase">PLAY</span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-12 text-zinc-400 text-sm max-w-xl mx-auto italic">
          Utilizamos aplicativos reconhecidos, estáveis e atualizados para garantir a melhor experiência ao usuário final.
        </p>
      </div>
    </section>
  );
};

export default Partners;
