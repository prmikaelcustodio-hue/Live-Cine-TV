
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[60] group">
      <div className="absolute -top-14 right-0 bg-white text-black text-[10px] font-black py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.1)] uppercase tracking-widest translate-y-2 group-hover:translate-y-0">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
          Teste Grátis em 1 Minuto!
        </span>
      </div>
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-[0_0_40px_rgba(34,197,94,0.4)] transition-all hover:scale-110 hover:bg-green-600 active:scale-95"
      >
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></span>
        <i className="fab fa-whatsapp text-4xl relative z-10"></i>
      </a>
    </div>
  );
};

export default WhatsAppButton;
