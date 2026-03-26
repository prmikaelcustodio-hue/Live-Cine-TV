
import React from 'react';
import { getWhatsAppLink } from '../constants';

const SupportPage: React.FC = () => {
  const commonIssues = [
    { 
      title: "Imagem travando?", 
      icon: "fa-wifi", 
      solution: "Verifique sua conexão com a internet. Recomendamos cabo de rede para Smart TVs e TV Box para maior estabilidade." 
    },
    { 
      title: "Aplicativo não abre?", 
      icon: "fa-mobile-screen", 
      solution: "Tente limpar o cache do aplicativo ou reinstalá-lo. Verifique se há atualizações disponíveis na sua loja de apps." 
    },
    { 
      title: "Esqueci minha senha?", 
      icon: "fa-key", 
      solution: "Chame nosso suporte no WhatsApp informando o seu nome de usuário ou e-mail de cadastro para recuperação." 
    },
    { 
      title: "Como configurar na TV?", 
      icon: "fa-tv", 
      solution: "Temos tutoriais em vídeo para cada modelo de TV. Solicite o link do seu modelo para o nosso suporte." 
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-500/10 blur-[120px] -z-10"></div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-black uppercase tracking-[0.3em] mb-6">
            Central de Ajuda
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight uppercase italic">
            Suporte <span className="gradient-text">Especializado</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Problemas técnicos ou dúvidas sobre sua assinatura? Nosso time está pronto para te atender de forma rápida e eficiente.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="glass-card p-12 rounded-[3rem] border border-amber-500/10 flex flex-col items-center text-center group hover:bg-amber-500/5 transition-all">
            <div className="w-20 h-20 bg-green-500/10 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
               <i className="fab fa-whatsapp text-4xl text-green-500"></i>
            </div>
            <h3 className="text-2xl font-black text-white mb-4 uppercase italic">Suporte Técnico</h3>
            <p className="text-zinc-500 mb-8 max-w-xs">Para problemas com sinal, aplicativos ou configurações em dispositivos.</p>
            <a 
              href={getWhatsAppLink("Olá! Preciso de suporte técnico para meu acesso Live Cine TV.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white w-full py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-green-900/20"
            >
              Falar com Técnico
            </a>
          </div>

          <div className="glass-card p-12 rounded-[3rem] border border-amber-500/10 flex flex-col items-center text-center group hover:bg-amber-500/5 transition-all">
            <div className="w-20 h-20 bg-amber-500/10 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
               <i className="fas fa-shopping-cart text-3xl text-amber-500"></i>
            </div>
            <h3 className="text-2xl font-black text-white mb-4 uppercase italic">Vendas e Renovação</h3>
            <p className="text-zinc-500 mb-8 max-w-xs">Para assinar novos planos, renovar assinaturas ou tirar dúvidas comerciais.</p>
            <a 
              href={getWhatsAppLink("Olá! Gostaria de renovar minha assinatura ou tirar dúvidas sobre os planos.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-500 hover:bg-amber-600 text-black w-full py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-amber-500/20"
            >
              Falar com Vendedor
            </a>
          </div>
        </div>

        {/* Troubleshooting Section */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter">
              Soluções <span className="text-amber-500">Rápidas</span>
            </h2>
            <p className="text-zinc-500 mt-2">Tente estes passos simples antes de chamar o suporte.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {commonIssues.map((issue, idx) => (
              <div key={idx} className="bg-zinc-900/40 p-8 rounded-[2.5rem] border border-zinc-800/50 hover:border-amber-500/20 transition-all">
                <i className={`fas ${issue.icon} text-amber-500 text-2xl mb-6`}></i>
                <h4 className="text-lg font-bold text-white mb-3">{issue.title}</h4>
                <p className="text-zinc-500 text-xs leading-relaxed">{issue.solution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Support Banner */}
        <div className="bg-gradient-to-br from-zinc-900 to-black p-12 lg:p-20 rounded-[4rem] border border-zinc-800 relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]"></div>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic mb-8">Horário de Atendimento</h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-12">
               <div className="flex flex-col items-center gap-2">
                  <span className="text-zinc-500 uppercase font-black tracking-widest text-xs">Segunda a Sexta</span>
                  <span className="text-amber-500 text-2xl font-black italic">08:00 às 23:00</span>
               </div>
               <div className="hidden md:block w-px h-12 bg-zinc-800"></div>
               <div className="flex flex-col items-center gap-2">
                  <span className="text-zinc-500 uppercase font-black tracking-widest text-xs">Sábados e Domingos</span>
                  <span className="text-amber-500 text-2xl font-black italic">09:00 às 21:00</span>
               </div>
            </div>
            <p className="mt-12 text-zinc-600 text-sm max-w-xl mx-auto font-medium">
               Assinantes VIP possuem suporte emergencial disponível em horários estendidos via linha direta exclusiva.
            </p>
        </div>

        {/* Final CTA */}
        <div className="mt-32 text-center">
           <p className="text-zinc-400 mb-8 font-medium">Ainda precisa de ajuda?</p>
           <a 
            href={getWhatsAppLink("Olá! Estou no site e preciso de suporte agora.")}
            className="inline-flex items-center gap-4 bg-white text-black px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-2xl hover:bg-amber-500 active:scale-95"
          >
            <i className="fab fa-whatsapp text-3xl"></i>
            Chamar Suporte Agora
          </a>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
