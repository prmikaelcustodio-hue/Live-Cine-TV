
import React, { useState } from 'react';

interface FooterProps {
  onNavigate: (view: 'home' | 'plans' | 'reseller' | 'support', sectionId?: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-black border-t border-zinc-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <button 
            onClick={() => onNavigate('home', 'home')}
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            {!logoError ? (
              <img 
                src="https://r.jina.ai/i/61f237f815804473855734812316e6f1" 
                alt="Live Cine TV Logo" 
                className="h-16 w-auto object-contain block"
                onError={() => setLogoError(true)}
                loading="lazy"
              />
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded flex items-center justify-center">
                  <i className="fas fa-film text-black text-lg"></i>
                </div>
                <div className="flex flex-col items-start leading-none text-left">
                  <span className="text-lg font-black text-white tracking-tighter uppercase">LIVE CINE</span>
                  <span className="text-[10px] font-bold text-amber-500 tracking-[0.4em] uppercase">TV</span>
                </div>
              </div>
            )}
          </button>

          <div className="flex flex-wrap justify-center gap-10 text-zinc-500 text-sm font-semibold">
            <button onClick={() => onNavigate('home', 'home')} className="hover:text-amber-500 transition-colors">Início</button>
            <button onClick={() => onNavigate('plans')} className="hover:text-amber-500 transition-colors text-zinc-200">Planos</button>
            <button onClick={() => onNavigate('reseller')} className="hover:text-amber-500 transition-colors text-zinc-200">Revenda</button>
            <button onClick={() => onNavigate('support')} className="hover:text-amber-500 transition-colors text-zinc-200">Suporte</button>
          </div>

          <div className="flex gap-5">
            {[ 'instagram', 'facebook', 'youtube' ].map((social) => (
              <a 
                key={social}
                href="#" 
                className="w-11 h-11 rounded-full bg-zinc-900/50 border border-zinc-800 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all text-zinc-400"
              >
                <i className={`fab fa-${social} text-lg`}></i>
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-zinc-900/50 text-center">
          <p className="text-zinc-600 text-xs uppercase tracking-[0.2em] font-medium">
            © 2024 LIVE CINE TV. A SUA MELHOR ESCOLHA EM ENTRETENIMENTO PREMIUM.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
