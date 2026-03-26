import React from 'react';
import { DEVICES } from '../constants';

const Compatibility: React.FC = () => {
  return (
    <section className="py-24 overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-amber-500/5 rounded-full blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 space-y-10">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                Cinema em <br/><span className="gradient-text">Qualquer Tela</span>
              </h2>
              <p className="text-zinc-400 text-xl leading-relaxed">
                Nossa tecnologia de streaming se adapta ao seu dispositivo. Assista na TV, Celular, Tablet ou PC com a mesma qualidade de cinema.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {DEVICES.map((device, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-zinc-900/20 p-5 rounded-2xl border border-zinc-800/50 transition-all hover:border-amber-500/30 hover:bg-zinc-900/40 group">
                  <div className="w-12 h-12 flex items-center justify-center text-amber-500/60 group-hover:text-amber-500 transition-colors">
                    <i className={`fas ${device.icon} text-2xl`}></i>
                  </div>
                  <span className="text-sm font-bold text-zinc-300 uppercase tracking-wider">{device.name}</span>
                </div>
              ))}
            </div>

            <div className="p-8 bg-amber-500/5 border border-amber-500/20 rounded-[2rem] flex items-center gap-6">
              <div className="w-14 h-14 bg-amber-500/10 rounded-full flex items-center justify-center shrink-0">
                <i className="fas fa-crown text-amber-500 text-2xl"></i>
              </div>
              <p className="text-base text-zinc-300 leading-relaxed">
                <span className="font-bold text-amber-500">Live Cine TV:</span> O único sistema que garante 4K nativo com compressão inteligente para conexões móveis.
              </p>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
             <div className="relative z-10 glass-card rounded-[4rem] p-5 shadow-[0_0_100px_rgba(245,158,11,0.05)] border-amber-500/10 overflow-hidden aspect-square flex items-center justify-center transform lg:scale-110 lg:rotate-2 hover:rotate-0 transition-all duration-700">
                <img 
                    src="https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=800" 
                    alt="Cinema experience at home" 
                    className="rounded-[3.5rem] w-full h-full object-cover opacity-90 brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-12 left-12">
                   <div className="bg-amber-500 text-black px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-xl">
                      Live Cine TV 4K
                   </div>
                </div>
             </div>
             {/* Abstract tech shapes */}
             <div className="absolute -top-12 -left-12 w-64 h-64 bg-amber-500/10 rounded-full blur-[120px]"></div>
             <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-yellow-600/10 rounded-full blur-[120px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Compatibility;