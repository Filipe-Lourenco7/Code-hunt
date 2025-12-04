import React from "react";

const Benefits = () => {
  return (
    <section id="beneficios" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-2">
          Por que Code Hunt
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold mb-3">
          Tecnologia com pé no chão e foco em resultado.
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm md:text-base mb-8">
          Nada de projetos gigantes que você não usa depois. Cada entrega é pensada para encaixar
          na rotina real do seu negócio e crescer com o tempo.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4">
            <h3 className="text-sm font-semibold mb-2">Foco em negócios locais</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed">
              Entendemos a correria do dia a dia. Criamos soluções simples de usar e que realmente
              fazem diferença na operação.
            </p>
          </article>

          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4">
            <h3 className="text-sm font-semibold mb-2">Automação na prática</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed">
              Testamos fluxos, integrações e bots em cenários reais antes de aplicar no seu
              projeto. Menos tentativa, mais acerto.
            </p>
          </article>

          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4">
            <h3 className="text-sm font-semibold mb-2">Dados virando decisões</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed">
              Em poucos cliques, você enxerga se algo melhorou, piorou ou precisa ser ajustado —
              sem depender de outra pessoa para interpretar gráficos.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
