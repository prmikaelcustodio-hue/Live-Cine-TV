import React, { useEffect, useRef, useState } from 'react';
import { getWhatsAppLink } from '../constants';

const GeminiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [knowledge, setKnowledge] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string, link?: string, btnText?: string }[]>([
    { 
      role: 'ai', 
      text: 'Olá! Sou o concierge virtual da Live Cine TV. Como posso transformar sua experiência de entretenimento hoje? Aproveite: TODOS OS CANAIS LIBERADOS para teste agora!',
      link: getWhatsAppLink("Olá! Gostaria de testar a Live Cine TV com todos os canais liberados."),
      btnText: "QUERO TESTE GRÁTIS AGORA"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Carregar o conhecimento do arquivo txt
    fetch('/assistant_knowledge.txt')
      .then(res => res.text())
      .then(text => setKnowledge(text))
      .catch(err => console.error("Erro ao carregar conhecimento:", err));
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.toLowerCase();
    const waLink = getWhatsAppLink("Olá! Falei com o assistente virtual e gostaria de falar com um atendente humano.");
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setLoading(true);

    // Simular um pequeno delay para parecer real
    setTimeout(() => {
      let aiResponse = "";
      let buttonText = "Falar no WhatsApp";

      if (userMsg.includes("teste") || userMsg.includes("grátis") || userMsg.includes("gratis")) {
        aiResponse = "🔥 ACESSO LIBERADO! Você acaba de ganhar um TESTE VIP de 6 horas com TODOS OS CANAIS, FILMES E SÉRIES desbloqueados em 4K! Não perca tempo, clique no botão abaixo para receber seu login agora mesmo! 🚀";
        buttonText = "QUERO MEU TESTE GRÁTIS AGORA";
      } else if (userMsg.includes("plano") || userMsg.includes("preço") || userMsg.includes("valor") || userMsg.includes("quanto")) {
        aiResponse = "💎 Temos planos a partir de R$30 mensais! O nosso plano Anual é o mais vendido, custando apenas R$240 (você economiza R$120). Todos permitem 2 telas simultâneas e canais liberados!";
        buttonText = "VER TODOS OS PLANOS";
      } else if (userMsg.includes("canal") || userMsg.includes("futebol") || userMsg.includes("filme") || userMsg.includes("série") || userMsg.includes("serie")) {
        aiResponse = "⚽ Temos mais de 20.000 canais (Premiere, Combate, HBO) e 80.000 filmes e séries atualizados diariamente em 4K! Tudo liberado no seu teste.";
        buttonText = "LIBERAR CANAIS AGORA";
      } else if (userMsg.includes("funciona") || userMsg.includes("dispositivo") || userMsg.includes("tv") || userMsg.includes("celular")) {
        aiResponse = "📺 Funciona em tudo! Smart TVs (Samsung, LG, Android), TV Box, Celulares, PC e até Video Games. Instalação em 2 minutos!";
        buttonText = "COMO INSTALAR";
      } else if (userMsg.includes("revenda")) {
        aiResponse = "💰 Nossa revenda é a mais lucrativa do mercado, com lucros de até 300%. Temos painel completo e suporte VIP.";
        buttonText = "QUERO SER REVENDA";
      } else {
        aiResponse = "Olá! Entendi sua dúvida. Para te dar um atendimento personalizado e liberar seu acesso com todos os canais agora, fale com nosso suporte humano no WhatsApp.";
        buttonText = "LIBERAR MEU ACESSO";
      }

      setMessages(prev => [...prev, { role: 'ai', text: aiResponse, link: waLink, btnText: buttonText }]);
      setLoading(false);
    }, 800);
  };

  return (
    <>
      {/* Botão Flutuante (Lado Esquerdo para não chocar com o WhatsApp) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-[60] h-16 w-16 rounded-full bg-zinc-900 text-amber-500 shadow-2xl transition-all hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-amber-500/20 group"
        aria-label="Abrir assistente"
      >
        <div className="relative">
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-headset'} text-2xl`}></i>
          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
          )}
        </div>
      </button>

      {/* Janela do Chat */}
      {isOpen && (
        <div className="fixed bottom-24 left-6 z-[60] w-[calc(100vw-3rem)] sm:w-[380px] h-[550px] bg-[#0a0a0b] border border-zinc-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-zinc-900 to-black border-b border-zinc-800 flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <i className="fas fa-robot text-black text-lg"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-sm uppercase tracking-tighter">Live Cine Concierge</span>
              <span className="text-amber-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Inteligência Ativa
              </span>
            </div>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-grow p-6 overflow-y-auto space-y-4 scrollbar-hide bg-black/20"
          >
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-amber-500 text-black font-semibold rounded-tr-none' 
                    : 'bg-zinc-900 text-zinc-300 rounded-tl-none border border-zinc-800/50'
                }`}>
                  {msg.text}
                </div>
                {msg.link && (
                  <a 
                    href={msg.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-green-500/10"
                  >
                    <i className="fab fa-whatsapp text-sm"></i>
                    {msg.btnText || "Falar no WhatsApp"}
                  </a>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-zinc-900 p-4 rounded-2xl rounded-tl-none flex gap-1.5 border border-zinc-800/50">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 bg-zinc-900/50 border-t border-zinc-800">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pergunte sobre planos, testes..."
                className="flex-grow bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500/50 transition-colors"
              />
              <button 
                type="submit"
                disabled={loading || !input.trim()}
                className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-black hover:bg-amber-600 disabled:opacity-50 transition-all active:scale-95 shadow-lg shadow-amber-500/10"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default GeminiAssistant;