
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Ricardo Silva",
      role: "Assinante Premium",
      text: "A estabilidade nos jogos do Brasileirão é absurda. Já testei vários, mas a Live Cine é a única que não trava no 4K. Recomendo!",
      avatar: "https://i.pravatar.cc/150?u=ricardo"
    },
    {
      name: "Mariana Costa",
      role: "Plano Anual",
      text: "O catálogo de filmes é muito atualizado. Saiu no cinema e em poucos dias já estava no app com imagem perfeita. Nota 10 pro suporte!",
      avatar: "https://i.pravatar.cc/150?u=mariana"
    },
    {
      name: "André Santos",
      role: "Revendedor Master",
      text: "Mudei de vida com a revenda. O painel é super fácil de usar e o suporte me ajuda em tudo. Meus clientes estão amando a qualidade.",
      avatar: "https://i.pravatar.cc/150?u=andre"
    }
  ];

  return (
    <section className="py-24 bg-[#0d0d0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.1] uppercase tracking-tighter">
              O que nossos <br/><span className="text-amber-500 italic">Clientes dizem</span>
            </h2>
            <div className="w-20 h-1 bg-amber-500 mt-6 mx-auto md:mx-0 rounded-full opacity-50"></div>
          </div>
          <div className="flex items-center gap-4 bg-zinc-900/50 px-6 py-4 rounded-3xl border border-zinc-800 shadow-xl">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-zinc-900" alt="cliente satisfeito" />
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-amber-500 text-sm font-black leading-none">+5.000</span>
              <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Clientes Satisfeitos</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="glass-card p-10 rounded-[3rem] border border-zinc-800/50 hover:bg-amber-500/5 transition-all duration-500 group">
              <div className="flex gap-1 text-amber-500 mb-6">
                {[1,2,3,4,5].map(s => <i key={s} className="fas fa-star text-xs"></i>)}
              </div>
              <p className="text-zinc-300 italic mb-8 leading-relaxed font-medium">"{rev.text}"</p>
              <div className="flex items-center gap-4">
                <img src={rev.avatar} className="w-12 h-12 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all border border-zinc-800" alt={rev.name} />
                <div className="leading-tight text-left">
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">{rev.name}</h4>
                  <span className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">{rev.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
