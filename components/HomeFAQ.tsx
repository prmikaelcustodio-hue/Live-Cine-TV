
import React, { useState } from 'react';

const HomeFAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    { q: "O acesso de 6 horas é realmente gratuito?", a: "Sim! Oferecemos um teste de 6 horas totalmente grátis para que você conheça a estabilidade e a qualidade dos nossos canais 4K antes de assinar." },
    { q: "Quais são as formas de pagamento?", a: "Aceitamos Pix (com ativação imediata), Cartão de Crédito e Boleto. No Pix e Cartão, você recebe seus dados de acesso em menos de 1 minuto." },
    { q: "O que significa 'Acesso em 2 Telas'?", a: "Significa que você pode assistir em dois dispositivos ao mesmo tempo. Por exemplo: você assiste o jogo na Smart TV da sala enquanto outra pessoa assiste um filme no celular no quarto." },
    { q: "A Live Cine TV trava durante grandes jogos?", a: "Nossa infraestrutura é dimensionada para aguentar picos de tráfego. Utilizamos servidores CDN de alta performance que garantem 99.9% de uptime mesmo em finais de campeonato." },
    { q: "Preciso de um técnico para instalar?", a: "Não! A instalação é 100% digital e muito simples. Após a assinatura, enviamos um tutorial em vídeo passo a passo para o seu dispositivo. Em menos de 5 minutos você já está assistindo." },
    { q: "Funciona em Smart TVs antigas?", a: "Sim! Se sua TV for antiga e não aceitar os apps diretamente, você pode utilizar aparelhos como TV Box, Fire Stick ou Chromecast para transformar sua TV em uma central de entretenimento 4K." },
    { q: "Tem canais de esportes (Premiere, Combate, DAZN)?", a: "Sim! Todos os canais premium de esportes, incluindo Premiere, Combate, ESPN, Fox Sports e DAZN, estão inclusos na nossa grade sem custo adicional." },
    { q: "Posso assistir fora de casa (4G/5G)?", a: "Com certeza! Você pode levar sua programação para onde quiser. Funciona perfeitamente em redes móveis 4G/5G no seu celular ou tablet." }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
            Perguntas <span className="text-amber-500">Frequentes</span>
          </h2>
          <p className="text-zinc-500 mt-4">Tudo o que você precisa saber antes de dar o play.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300">
              <button 
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-zinc-900/50 transition-colors"
              >
                <span className="text-white font-bold tracking-tight">{faq.q}</span>
                <i className={`fas ${activeIndex === i ? 'fa-minus' : 'fa-plus'} text-amber-500 transition-transform duration-300`}></i>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${activeIndex === i ? 'max-h-60 p-6 pt-0' : 'max-h-0'}`}>
                <p className="text-zinc-500 text-sm leading-relaxed border-t border-zinc-800 pt-4">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeFAQ;
