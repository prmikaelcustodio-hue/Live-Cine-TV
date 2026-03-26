
import React from 'react';
import { PLANS, getWhatsAppLink } from '../constants';

const Pricing: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
          Escolha seu <span className="text-amber-500 italic">Plano</span>
        </h2>
        <p className="text-zinc-500 text-lg max-w-xl mx-auto">Qualidade 4K Ultra HD e suporte VIP em todos os pacotes.</p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
          <span className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
            <i className="fas fa-lock text-amber-500 mr-2"></i>
            Pagamento Seguro
          </span>
          <span className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
            <i className="fas fa-bolt text-amber-500 mr-2"></i>
            Ativação Instantânea
          </span>
          <span className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
            <i className="fas fa-rotate-left text-amber-500 mr-2"></i>
            Satisfação Garantida
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PLANS.map((plan) => (
          <div 
            key={plan.id} 
            className={`relative flex flex-col p-8 rounded-[2.5rem] border transition-all duration-500 hover:-translate-y-2 ${
              plan.isPopular 
                ? 'bg-gradient-to-b from-amber-500/10 to-transparent border-amber-500/50 shadow-[0_0_50px_rgba(245,158,11,0.1)]' 
                : 'bg-zinc-900/20 border-zinc-800/50 hover:border-amber-500/30'
            }`}
          >
            {/* 2 Screens Badge */}
            <div className="absolute top-6 right-6 px-2 py-1 bg-amber-500/10 border border-amber-500/30 rounded-lg text-[9px] font-black text-amber-500 uppercase tracking-tight">
              2 Telas
            </div>

            {plan.isPopular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-500 text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg whitespace-nowrap">
                Mais Vantajoso
              </div>
            )}
            
            <div className="mb-8 flex flex-col items-center text-center lg:items-start lg:text-left">
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{plan.name}</h3>
              <div className="flex items-baseline gap-1.5">
                <span className="text-zinc-500 text-xs font-black uppercase">R$</span>
                <span className="text-4xl font-black text-white tracking-tighter">{plan.price}</span>
                <span className="text-zinc-600 text-[10px] font-bold uppercase ml-1">/{plan.period}</span>
              </div>
              {plan.id === 'anual' && (
                <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-[9px] font-black text-green-500 uppercase tracking-widest">
                  Economize R$ 120,00/ano
                </div>
              )}
            </div>

            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-zinc-400">
                  <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                    <i className="fas fa-check text-amber-500 text-[10px]"></i>
                  </div>
                  <span className="leading-tight">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <a 
                href={getWhatsAppLink(`Olá! Quero liberar meu acesso agora no ${plan.name}!`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-5 block rounded-2xl font-black text-sm uppercase tracking-widest text-center transition-all ${
                  plan.isPopular 
                    ? 'bg-amber-500 text-black hover:bg-amber-600 shadow-xl shadow-amber-500/20 active:scale-95' 
                    : 'bg-zinc-800 text-white hover:bg-zinc-700 active:scale-95'
                }`}
              >
                {plan.isPopular ? 'Liberar Acesso VIP' : 'Assinar Agora'}
              </a>
              <p className="text-[10px] text-center text-zinc-600 font-bold uppercase tracking-widest">
                Sem fidelidade ou contratos longos
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
