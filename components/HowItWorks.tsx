
import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Teste Grátis 6h",
      desc: "Solicite seu teste de 6 horas agora mesmo e comprove nossa estabilidade premium.",
      icon: "fa-clock-rotate-left"
    },
    {
      number: "02",
      title: "Escolha seu Plano",
      desc: "Após testar e aprovar, selecione o pacote que melhor atende suas necessidades.",
      icon: "fa-list-check"
    },
    {
      number: "03",
      title: "Receba o Acesso",
      desc: "Após o pagamento, você recebe seu login definitivo instantaneamente via WhatsApp.",
      icon: "fa-key"
    },
    {
      number: "04",
      title: "Dê o Play",
      desc: "Instale nosso app no seu dispositivo e aproveite o melhor do 4K sem travamentos.",
      icon: "fa-play-circle"
    }
  ];

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">
            Como ter a <span className="text-amber-500 italic">Live Cine TV</span>?
          </h2>
          <p className="text-zinc-500 mt-4 text-lg max-w-2xl mx-auto">Simples, rápido e sem burocracia. Em 5 minutos você está assistindo.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[48px] left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent -z-10"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative group flex flex-col items-center text-center">
              <div className="relative w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center mb-8 group-hover:border-amber-500/50 transition-all duration-500 group-hover:-translate-y-2 shadow-xl">
                <i className={`fas ${step.icon} text-4xl text-amber-500 flex items-center justify-center`}></i>
                {/* Badge Number: Absolute centering with flex */}
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-black font-black text-sm shadow-lg">
                  <span className="inline-flex items-center justify-center leading-none">{step.number}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider leading-tight">{step.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-[240px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
