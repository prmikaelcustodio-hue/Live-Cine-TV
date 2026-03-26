import React from 'react';
import { WHATSAPP_LINK } from '../constants';

interface ResellerProps {
  onNavigate: (view: 'home' | 'plans' | 'reseller') => void;
}

const Reseller: React.FC<ResellerProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass-card rounded-[4rem] p-12 lg:p-20 relative overflow-hidden border-amber-500/5">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-amber-500/5 blur-[120px] -z-10"></div>
        
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-black uppercase tracking-[0.2em]">
              Empreenda Conosco
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Seja um Mestre da <br/><span className="gradient-text">Revenda</span>
            </h2>
            <p className="text-zinc-400 text-xl leading-relaxed">
              Mude de vida oferecendo a melhor plataforma de entretenimento do mercado. Lucros reais com suporte de quem entende de cinema.
            </p>
            
            <div className="space-y-6">
              {[
                { t: "Painel Exclusivo", d: "Gerencie centenas de clientes com 1 clique." },
                { t: "Suporte 24h", d: "Time técnico dedicado para garantir sua operação." },
                { t: "Margens de Luxo", d: "O melhor custo por crédito para maximizar seu lucro." }
              ].map((f, i) => (
                <div key={i} className="flex items-start gap-5 group">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center mt-1 border border-amber-500/20 group-hover:bg-amber-500 group-hover:text-black transition-all">
                    <i className="fas fa-check text-xs"></i>
                  </div>
                  <div>
                    <h4 className="font-black text-white uppercase text-sm tracking-widest">{f.t}</h4>
                    <p className="text-sm text-zinc-500 font-medium">{f.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 flex flex-wrap gap-6">
              <button 
                onClick={() => onNavigate('reseller')}
                className="inline-flex items-center gap-4 bg-amber-500 hover:bg-amber-600 text-black px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-2xl shadow-amber-500/20 transform hover:scale-105 active:scale-95"
              >
                <i className="fas fa-crown"></i>
                Quero ser Parceiro
              </button>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <img 
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800" 
              alt="Successful Partner Business" 
              className="relative rounded-[3rem] border border-zinc-800 shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000 brightness-75 group-hover:brightness-100"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-2 border-amber-500/30 rounded-full animate-ping"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reseller;