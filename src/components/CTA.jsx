import React from "react";

const CTA = () => {
  return (
    <section id="contato" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-slate-900/80 border border-slate-700/80 rounded-3xl px-6 py-8 md:px-10 md:py-10 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            Vamos tirar seu projeto do papel?
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto mb-6">
            Conta pra gente, em poucas linhas, qual é o seu negócio e o que você quer melhorar:
            presença online, atendimento, vendas ou visão de resultados. A primeira conversa é sem
            compromisso.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://wa.me/5511912477411"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-hunt-green to-hunt-cyan text-slate-950 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-400/40 transition-transform hover:-translate-y-0.5"
            >
              Falar com a Code Hunt no WhatsApp
            </a>
            <a
              href="#servicos"
              className="px-5 py-2.5 rounded-full text-sm font-semibold border border-slate-600/80 bg-slate-900/80 hover:border-hunt-green hover:bg-slate-900 transition"
            >
              Ver serviços novamente
            </a>
          </div>

          <p className="text-[11px] text-slate-500 mt-4">
            A ideia é entender se faz sentido para os dois lados antes de qualquer fechamento.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
