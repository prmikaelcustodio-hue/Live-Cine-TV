
import React from 'react';
import { getWhatsAppLink } from '../constants';

const ResellerPage: React.FC = () => {
  const lucrativePoints = [
    { title: "Alta demanda no mercado", icon: "fa-chart-line", desc: "Milhões de pessoas buscam entretenimento de qualidade e baixo custo todos os meses." },
    { title: "Produto Digital", icon: "fa-cloud-arrow-up", desc: "Sem estoque físico, sem frete e sem burocracia. Ativação instantânea pelo painel." },
    { title: "Venda Recorrente", icon: "fa-rotate", desc: "Receba todos os meses. O cliente renova e você lucra novamente sem esforço extra." },
    { title: "Margens Atrativas", icon: "fa-dollar-sign", desc: "Custo extremamente reduzido para revendedores, permitindo lucros acima de 300%." },
    { title: "Escalável", icon: "fa-arrow-trend-up", desc: "Quanto mais clientes você conquista, menor é o seu custo por crédito e maior seu lucro." }
  ];

  const prepaidPrices = [
    { range: "10 a 20 créditos", price: "8,00" },
    { range: "21 a 30 créditos", price: "7,00" },
    { range: "31 a 50 créditos", price: "6,00" },
    { range: "51 a 100 créditos", price: "5,00" },
    { range: "101 créditos ou mais", price: "4,00" }
  ];

  const monthlyPlans = [
    { credits: "20", price: "130,00" },
    { credits: "30", price: "170,00" },
    { credits: "50", price: "250,00" },
    { credits: "100", price: "400,00" },
    { credits: "200", price: "700,00" }
  ];

  const resellerMessage = "Olá! Tenho interesse em me tornar um revendedor da Live Cine TV. Gostaria de saber mais sobre como funciona o sistema de créditos e como posso começar.";
  const PANEL_LINK = "https://painelxprimetv.top/#/rs/pKDawJJ1RA/bOxLAVyDZ7";

  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-24 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-500/10 blur-[120px] -z-10"></div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-black uppercase tracking-[0.3em] mb-6">
            Oportunidade de Ouro
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tight leading-none uppercase italic">
            Ganhe dinheiro <br/><span className="gradient-text">revendendo IPTV</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Um negócio digital lucrativo, com alta procura, baixo investimento e retorno rápido. Transforme entretenimento em renda recorrente.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={getWhatsAppLink(resellerMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-4 bg-amber-500 hover:bg-amber-600 text-black px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-[0_0_50px_rgba(245,158,11,0.3)] transform hover:scale-105 active:scale-95"
            >
              <i className="fas fa-rocket"></i>
              QUERO SER REVENDEDOR
            </a>
            <a 
              href={PANEL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-4 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all transform hover:scale-105 active:scale-95"
            >
              <i className="fas fa-desktop"></i>
              CRIAR PAINEL
            </a>
          </div>
        </div>

        {/* Why it's lucrative */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
              Por que este é um <span className="text-amber-500">negócio lucrativo?</span>
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lucrativePoints.map((point, idx) => (
              <div key={idx} className="glass-card p-10 rounded-[3rem] border border-zinc-800 hover:border-amber-500/30 transition-all group">
                <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                  <i className={`fas ${point.icon} text-2xl text-amber-500 group-hover:text-black`}></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wide">{point.title}</h3>
                <p className="text-zinc-500 leading-relaxed text-sm">{point.desc}</p>
              </div>
            ))}
            <div className="lg:col-span-1 bg-gradient-to-br from-amber-500 to-amber-700 p-10 rounded-[3rem] flex flex-col justify-center shadow-2xl">
                <p className="text-black font-black text-xl leading-tight text-left md:text-center italic">
                    "Você compra créditos com valor reduzido e revende pelo preço final, ficando com o lucro integral em cada venda."
                </p>
                <div className="mt-6 flex items-center justify-center gap-3">
                   <div className="w-10 h-0.5 bg-black/30"></div>
                   <span className="text-black/70 text-xs font-bold uppercase tracking-widest">Modelo de Sucesso</span>
                   <div className="w-10 h-0.5 bg-black/30"></div>
                </div>
            </div>
          </div>
        </section>

        {/* Pricing Tables */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
              Tabela de Preços <span className="text-amber-500 italic">Exclusiva</span>
            </h2>
            <p className="text-zinc-500 mt-2 font-medium">Quanto mais créditos você compra, maior é o seu lucro por venda.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Prepaid Table */}
            <div className="glass-card rounded-[3rem] overflow-hidden border border-amber-500/10">
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 p-8 border-b border-amber-500/20">
                <h3 className="text-2xl font-black text-white uppercase italic tracking-wider flex items-center gap-3">
                   <i className="fas fa-wallet text-amber-500"></i> Plano Revenda Pré-Pago
                </h3>
              </div>
              <div className="p-8">
                <div className="space-y-4">
                  {prepaidPrices.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:bg-zinc-800 transition-colors">
                      <span className="text-zinc-300 font-bold uppercase text-sm tracking-widest">{item.range}</span>
                      <div className="text-right">
                        <span className="text-xs text-zinc-500 mr-2 font-bold uppercase">R$</span>
                        <span className="text-2xl font-black text-amber-500">{item.price}</span>
                        <span className="text-[10px] text-zinc-600 ml-1 font-black uppercase">/ crédito</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Monthly Table */}
            <div className="glass-card rounded-[3rem] overflow-hidden border border-amber-500/10 relative">
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 p-8 border-b border-amber-500/20">
                <h3 className="text-2xl font-black text-white uppercase italic tracking-wider flex items-center gap-3">
                   <i className="fas fa-calendar-check text-amber-500"></i> Plano Mensalista
                </h3>
              </div>
              <div className="p-8">
                <div className="space-y-4 mb-6">
                  {monthlyPlans.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:bg-zinc-800 transition-colors">
                      <div className="flex flex-col">
                        <span className="text-amber-500 font-black text-xl">{item.credits}</span>
                        <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Créditos</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-zinc-500 mr-2 font-bold uppercase">R$</span>
                        <span className="text-2xl font-black text-white">{item.price}</span>
                        <span className="text-[10px] text-zinc-600 ml-1 font-black uppercase">/ mensal</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Important Observation */}
                <div className="bg-amber-500/5 border border-amber-500/20 p-4 rounded-2xl mb-4">
                  <div className="flex gap-3 text-left text-zinc-400">
                    <i className="fas fa-circle-exclamation text-amber-500 mt-1"></i>
                    <div>
                      <p className="text-[11px] font-black text-amber-500 uppercase tracking-widest mb-1">Observação Importante</p>
                      <p className="text-xs font-medium leading-relaxed">
                        No plano mensalista, os créditos <span className="text-zinc-200 font-bold">não são acumulativos</span>. A renovação ocorre automaticamente mediante a confirmação do pagamento mensal.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs text-zinc-500 font-medium italic">
                    Ideal para quem deseja previsibilidade, escala e crescimento constante.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Profit Example Section - OPTIMIZED FOR BETTER VISIBILITY */}
        <section className="mb-32 bg-amber-500 rounded-[3rem] md:rounded-[5rem] p-8 md:p-20 relative overflow-hidden shadow-[0_0_100px_rgba(245,158,11,0.25)]">
            {/* Design Elements */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-white/5 rounded-full blur-[80px]"></div>
            <div className="absolute top-1/2 right-[-10%] w-96 h-96 bg-black/10 rounded-full blur-[120px] -z-0"></div>
            
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
                <div className="space-y-10 text-left">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-7xl font-black text-black leading-[0.9] uppercase italic tracking-tighter">
                            Exemplo Real <br/>
                            <span className="text-black/60">de Lucratividade</span>
                        </h2>
                        <div className="w-32 h-2 bg-black rounded-full"></div>
                    </div>
                    
                    <p className="text-black text-lg md:text-2xl font-medium leading-tight max-w-lg">
                        Ao vender um acesso mensal por <span className="font-black underline decoration-black/20 decoration-4 underline-offset-4">R$ 35,00</span> com custo de <span className="font-black">R$ 4,00</span>, seus resultados escalam rápido:
                    </p>

                    <div className="space-y-4 w-full">
                        {/* Box 1: Profit per unit */}
                        <div className="bg-black p-6 md:p-8 rounded-[2rem] border border-white/10 shadow-2xl group transition-all hover:scale-[1.02]">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                                        <i className="fas fa-plus text-amber-500"></i>
                                    </div>
                                    <span className="text-zinc-400 font-black uppercase text-[10px] tracking-[0.2em]">Lucro por Venda:</span>
                                </div>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-zinc-500 text-sm font-bold">R$</span>
                                    <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">31,00</span>
                                </div>
                            </div>
                        </div>

                        {/* Box 2: Total Monthly (The "Goal") */}
                        <div className="bg-zinc-950 p-8 md:p-10 rounded-[2.5rem] border-2 border-amber-400/30 shadow-[0_20px_60px_rgba(0,0,0,0.4)] relative group transition-all hover:scale-[1.02]">
                            <div className="absolute -top-3 left-8 bg-amber-500 text-black px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                                Com 100 Clientes
                            </div>
                            <div className="flex flex-col justify-center items-start gap-4">
                                <span className="text-zinc-500 font-black uppercase text-xs tracking-[0.2em] flex items-center gap-2">
                                    <i className="fas fa-chart-line text-amber-500"></i>
                                    Renda Mensal Total:
                                </span>
                                <div className="flex items-baseline gap-3">
                                    <span className="text-amber-500 text-xl font-black">R$</span>
                                    <span className="text-5xl md:text-7xl font-black text-white tracking-tighter">3.100,00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card of list (Right side) */}
                <div className="relative group lg:block">
                    <div className="bg-zinc-950 text-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl border border-white/5 md:transform md:rotate-2 hover:rotate-0 transition-transform duration-700">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-black shadow-lg shadow-amber-500/20">
                                <i className="fas fa-star text-xl"></i>
                            </div>
                            <h4 className="text-amber-500 font-black uppercase tracking-[0.2em] text-sm md:text-base">Estrutura Profissional</h4>
                        </div>
                        
                        <ul className="space-y-6">
                            {[
                                { t: "Painel Master de Alta Performance", i: "fa-sliders" },
                                { t: "Servidores Estáveis (CDN Própria)", i: "fa-server" },
                                { t: "Ativação em 1 Clique pelo Zap", i: "fa-bolt" },
                                { t: "Biblioteca 4K Atualizada Diariamente", i: "fa-clapperboard" },
                                { t: "Suporte VIP 24h para Revendedores", i: "fa-headset" }
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-5 group/item">
                                    <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-amber-500 border border-zinc-800 group-hover/item:bg-amber-500 group-hover/item:text-black transition-all">
                                        <i className={`fas ${item.i} text-xs`}></i>
                                    </div>
                                    <span className="font-bold text-sm md:text-base tracking-tight text-zinc-300 group-hover/item:text-white transition-colors">
                                        {item.t}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-12 pt-8 border-t border-zinc-900">
                            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest text-center">
                                Seja o mestre do seu próprio negócio
                            </p>
                        </div>
                    </div>
                    {/* Floating glow behind card */}
                    <div className="absolute -inset-4 bg-amber-500/10 rounded-[4rem] blur-2xl -z-10 animate-pulse"></div>
                </div>
            </div>
        </section>

        {/* Security & CTA */}
        <section className="text-center space-y-12 py-12">
           <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
              <div className="flex flex-col items-center gap-2">
                 <i className="fas fa-shield-halved text-4xl text-amber-500"></i>
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Serviço Legalizado</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                 <i className="fas fa-lock text-4xl text-amber-500"></i>
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Plataforma Segura</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                 <i className="fas fa-headset text-4xl text-amber-500"></i>
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Suporte Direto</span>
              </div>
           </div>

           <div className="max-w-4xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic">
                 Comece seu <span className="text-amber-500">negócio digital</span> hoje
              </h2>
              <p className="text-zinc-500 text-xl font-medium">
                 Não perca tempo. O mercado de entretenimento digital é um dos que mais cresce no mundo. Transforme seu tempo em lucro real.
              </p>
              <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
                <a 
                    href={getWhatsAppLink(resellerMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-6 bg-white text-black px-12 py-6 rounded-[2rem] font-black text-2xl transition-all shadow-[0_0_80px_rgba(255,255,255,0.1)] hover:shadow-amber-500/20 active:scale-95 overflow-hidden"
                >
                    <div className="absolute inset-0 bg-amber-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    <span className="relative z-10 flex items-center gap-4">
                        <i className="fab fa-whatsapp text-3xl"></i>
                        Falar com Gerente
                    </span>
                </a>
                <a 
                    href={PANEL_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-6 bg-zinc-900 border border-zinc-800 text-white px-12 py-6 rounded-[2rem] font-black text-2xl transition-all hover:bg-zinc-800 active:scale-95"
                >
                    <i className="fas fa-desktop text-2xl text-amber-500"></i>
                    Criar Painel Agora
                </a>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default ResellerPage;
