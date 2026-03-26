
import React from 'react';

const Security: React.FC = () => {
  const securityFeatures = [
    { title: "Entretenimento Legal", icon: "fa-certificate", desc: "Plataforma estável com licença premium." },
    { title: "Servidores Cinema", icon: "fa-rocket", desc: "Infraestrutura de alta fidelidade sem delay." },
    { title: "Suporte VIP", icon: "fa-user-tie", desc: "Atendimento de elite via WhatsApp 24/7." },
    { title: "Privacidade Total", icon: "fa-user-shield", desc: "Seus dados criptografados em nível militar." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-4xl font-black text-white uppercase tracking-tighter">
          Sua <span className="text-amber-500 italic">Tranquilidade</span> é Nossa Prioridade
        </h2>
        <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full opacity-30"></div>
        <p className="text-zinc-500 text-lg">Assista sem preocupações. Segurança máxima em cada frame.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {securityFeatures.map((item, idx) => (
          <div key={idx} className="bg-zinc-900/20 p-10 rounded-[2.5rem] border border-zinc-800/50 text-center hover:border-amber-500/30 transition-all duration-500 group flex flex-col items-center">
            <div className="w-20 h-20 bg-amber-500/5 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-amber-500 group-hover:scale-110 transition-all duration-500">
              <i className={`fas ${item.icon} text-3xl text-amber-500 group-hover:text-black transition-colors flex items-center justify-center`}></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">{item.title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-[200px]">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Security;
