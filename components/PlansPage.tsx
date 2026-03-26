
import React from 'react';
import Pricing from './Pricing';
import { WHATSAPP_LINK } from '../constants';

const PlansPage: React.FC = () => {
  const faqs = [
    { q: "Como recebo meu acesso?", a: "Imediatamente após a confirmação do pagamento, enviamos as credenciais via WhatsApp e E-mail com um guia de instalação rápido." },
    { q: "Posso cancelar quando quiser?", a: "Sim, nossos planos não possuem fidelidade ou multas de cancelamento. Você usa pelo tempo contratado e renova apenas se desejar." },
    { q: "Funciona em quais aparelhos?", a: "Smart TVs (Samsung, LG, Android), Celulares (Android/iOS), TV Box, Computadores e Videogames (via navegador ou app)." },
    { q: "Tem conteúdo adulto e controle dos pais?", a: "Sim, possuímos uma vasta biblioteca de conteúdo adulto que vem bloqueada por padrão com senha, garantindo a segurança das crianças." },
    { q: "Posso usar as 2 telas em locais diferentes?", a: "Sim! Você pode usar uma tela na sua casa e a outra em qualquer lugar do mundo, desde que não ultrapasse o limite de 2 conexões simultâneas." },
    { q: "Como funciona a renovação?", a: "Próximo ao vencimento, nosso sistema enviará um lembrete. Você pode renovar pelo mesmo valor e manter o seu usuário e listas de favoritos intactos." }
  ];

  return (
    <div className="pt-32 pb-24">
      {/* Plans Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-[0.2em] mb-6">
          Investimento em Diversão
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
          A Melhor Experiência de <br/>
          <span className="gradient-text">TV e Streaming</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
          Escolha o plano que melhor se adapta ao seu estilo de vida. Qualidade 4K garantida com o suporte mais rápido do mercado.
        </p>
      </div>

      <div className="mb-24">
        <Pricing />
      </div>

      {/* Comparison or Extra Benefits */}
      <div className="bg-[#0d0d0f] py-24 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <i className="fas fa-bolt text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-white">Ativação Instantânea</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">Não perca tempo esperando. Assine e comece a assistir em menos de 5 minutos com nosso sistema automatizado.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <i className="fas fa-headset text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-white">Suporte Premium</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">Nossa equipe de suporte está pronta para te ajudar via WhatsApp a qualquer hora do dia ou da noite.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <i className="fas fa-sync text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-white">Atualizações Diárias</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">Novos filmes e episódios de séries são adicionados diariamente para manter seu catálogo sempre atual.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section for Plans */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Dúvidas Frequentes</h2>
        <div className="grid gap-6">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl border border-zinc-800">
              <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                <span className="w-6 h-6 bg-blue-600/20 text-blue-500 rounded-full flex items-center justify-center text-xs">?</span>
                {faq.q}
              </h4>
              <p className="text-zinc-500 text-sm pl-9">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center bg-gradient-to-br from-blue-600/10 to-transparent p-12 rounded-[3rem] border border-blue-500/20">
          <h3 className="text-2xl font-bold text-white mb-4">Ainda tem dúvidas?</h3>
          <p className="text-zinc-400 mb-8">Nossa equipe comercial está online agora para te ajudar!</p>
          <a 
            href={WHATSAPP_LINK}
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-green-900/20 active:scale-95"
          >
            <i className="fab fa-whatsapp text-2xl"></i>
            Falar com Consultor
          </a>
        </div>
      </div>
    </div>
  );
};

export default PlansPage;
