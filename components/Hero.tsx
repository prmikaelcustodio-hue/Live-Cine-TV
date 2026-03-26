
import React, { useState, useEffect } from 'react';
import { getWhatsAppLink } from '../constants';

interface HeroProps {
  onNavigate: (view: 'home' | 'plans' | 'reseller' | 'support') => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [activeUsers, setActiveUsers] = useState(2140);
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 0 });

  useEffect(() => {
    const userInterval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 3000);

    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => {
      clearInterval(userInterval);
      clearInterval(timerInterval);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10 hidden lg:block"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>

      {/* Decorative Lights */}
      <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-amber-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center w-full relative z-20">
        <div className="space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start pt-10 lg:pt-0">
          <div className="flex flex-col items-center lg:items-start gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              Oferta de Verão: 6 Horas de Teste Grátis
            </div>
            <div className="flex items-center gap-6">
              <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <i className="fas fa-user-group text-amber-500"></i>
                {activeUsers.toLocaleString()} ativos agora
              </div>
              <div className="text-[10px] font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
                <i className="fas fa-clock"></i>
                Expira em: {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
              </div>
            </div>
          </div>
          
          <h1 className="text-[2.6rem] sm:text-5xl md:text-8xl font-black text-white leading-[1.1] md:leading-[0.95] tracking-tighter uppercase italic flex flex-col items-center lg:items-start">
            <span className="block mb-1">Canais 100%</span>
            <span className="bg-amber-500 text-black px-3 py-1 sm:px-4 sm:py-2 inline-block rounded-sm shadow-[0_0_30px_rgba(245,158,11,0.2)]">
              Liberados.
            </span>
          </h1>
          
          <p className="text-base md:text-xl text-zinc-400 max-w-xl leading-relaxed font-medium px-4 lg:px-0">
            A melhor IPTV do Brasil com <span className="text-white font-bold">estabilidade 4K real</span>. Assista Premiere, Combate, HBO e milhares de filmes sem travamentos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 lg:px-0 pt-4">
            <a 
              href={getWhatsAppLink("Olá! Quero meu teste grátis de 6 horas com todos os canais liberados agora!")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-4 bg-amber-500 hover:bg-amber-600 text-black px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(245,158,11,0.3)] active:scale-95"
            >
              <i className="fab fa-whatsapp text-2xl group-hover:rotate-12 transition-transform"></i>
              LIBERAR TESTE GRÁTIS
            </a>
            <button 
              onClick={() => onNavigate('plans')}
              className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all border border-white/10 backdrop-blur-md active:scale-95"
            >
              VER PLANOS VIP
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 opacity-60 grayscale hover:grayscale-0 transition-all">
            <div className="flex items-center gap-2">
              <i className="fas fa-check-circle text-amber-500"></i>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">7 Dias de Garantia</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-bolt text-amber-500"></i>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Ativação em 2 Min</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-headset text-amber-500"></i>
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Suporte 24/7</span>
            </div>
          </div>

          {/* Stats Section Otimizada */}
          <div className="flex items-center justify-center lg:justify-start gap-4 md:gap-12 pt-16 w-full px-4 lg:px-0">
            <div className="flex flex-col items-center lg:items-start group">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl md:text-5xl font-black text-white tracking-tighter transition-all group-hover:text-amber-500">20K</span>
                <span className="text-amber-500 text-2xl font-black">+</span>
              </div>
              <span className="text-[9px] md:text-xs uppercase tracking-[0.2em] text-zinc-500 font-black mt-2 transition-colors group-hover:text-zinc-300">Canais UHD</span>
            </div>
            
            <div className="w-px h-12 bg-zinc-800/80"></div>
            
            <div className="flex flex-col items-center lg:items-start group">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl md:text-5xl font-black text-white tracking-tighter transition-all group-hover:text-amber-500">80K</span>
                <span className="text-amber-500 text-2xl font-black">+</span>
              </div>
              <span className="text-[9px] md:text-xs uppercase tracking-[0.2em] text-zinc-500 font-black mt-2 transition-colors group-hover:text-zinc-300">Filmes/Séries</span>
            </div>
            
            <div className="w-px h-12 bg-zinc-800/80"></div>
            
            <div className="flex flex-col items-center lg:items-start group">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl md:text-5xl font-black text-white tracking-tighter transition-all group-hover:text-amber-500">99</span>
                <span className="text-amber-500 text-2xl font-black">%</span>
              </div>
              <span className="text-[9px] md:text-xs uppercase tracking-[0.2em] text-zinc-500 font-black mt-2 transition-colors group-hover:text-zinc-300">Uptime Real</span>
            </div>
          </div>
        </div>

        {/* Hero Image Section */}
        <div className="relative lg:h-screen flex items-center justify-center lg:justify-end pb-12 lg:pb-0">
          <div className="relative z-10 w-full lg:w-[120%] h-[300px] sm:h-[400px] lg:h-[600px] lg:-mr-[20%] rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(245,158,11,0.05)] animate-float mx-4 lg:mx-0">
            <img 
              src="https://static.vecteezy.com/ti/fotos-gratis/p1/35791501-ai-gerado-a-estendido-familia-do-avos-pais-e-criancas-colhido-por-ai-uma-ampla-tela-televisao-foto.jpg" 
              alt="Família assistindo Live Cine TV" 
              className="w-full h-full object-cover contrast-[1.05] brightness-[0.85]"
            />
            
            {/* Real-time Sales Toast */}
            <div className="absolute bottom-6 left-6 right-6 lg:left-auto lg:right-12">
               <div className="bg-black/90 backdrop-blur-xl border border-amber-500/20 px-5 py-3 rounded-2xl flex items-center gap-4 shadow-2xl">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                  <div className="flex flex-col leading-tight text-left">
                    <span className="text-[9px] text-zinc-500 font-black uppercase tracking-widest">Nova Assinatura</span>
                    <span className="text-[11px] text-white font-bold">Plano VIP ativado agora por Lucas R.</span>
                  </div>
               </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
          
          {/* Abstract glow behind image */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px] -z-10"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
