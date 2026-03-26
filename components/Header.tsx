
import React, { useState } from 'react';

interface HeaderProps {
  activeSection: string;
  currentView: 'home' | 'plans' | 'reseller' | 'support';
  onNavigate: (view: 'home' | 'plans' | 'reseller' | 'support', sectionId?: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, currentView, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Início', id: 'home', view: 'home' as const, section: 'home' },
    { name: 'Conteúdos', id: 'conteudo', view: 'home' as const, section: 'conteudo' },
    { name: 'Planos', id: 'planos', view: 'plans' as const },
    { name: 'Revenda', id: 'revenda', view: 'reseller' as const },
    { name: 'Suporte', id: 'suporte', view: 'support' as const },
  ];

  const handleLinkClick = (view: 'home' | 'plans' | 'reseller' | 'support', section?: string) => {
    onNavigate(view, section);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button 
            onClick={() => handleLinkClick('home', 'home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <i className="fas fa-play text-black text-lg ml-0.5"></i>
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="text-xl font-black tracking-tighter text-white uppercase">LIVE CINE</span>
              <span className="text-[10px] font-bold text-amber-500 tracking-[0.4em] uppercase ml-0.5">TV PREMIUM</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.view, link.section)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-lg hover:bg-white/5 ${
                  (currentView === link.view && (link.view !== 'home' || activeSection === link.section))
                    ? 'text-amber-500' 
                    : 'text-zinc-400'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button 
              onClick={() => handleLinkClick('home', 'home')}
              className="bg-amber-500 hover:bg-amber-600 text-black px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-amber-500/10 active:scale-95 animate-pulse"
            >
              Teste Grátis 6h
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-zinc-400 hover:text-white p-2"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0a0a0b] border-b border-zinc-900 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.view, link.section)}
                className={`block w-full text-left px-3 py-4 text-sm font-bold uppercase tracking-widest rounded-lg ${
                  (currentView === link.view && (link.view !== 'home' || activeSection === link.section))
                    ? 'text-amber-500 bg-amber-500/5' 
                    : 'text-zinc-400 hover:bg-zinc-900/30'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4">
              <button 
                onClick={() => handleLinkClick('plans')}
                className="block w-full text-center bg-amber-500 text-black py-4 rounded-xl font-black uppercase tracking-widest active:scale-95 transition-transform"
              >
                Ver Planos
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
