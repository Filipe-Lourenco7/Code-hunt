import React from "react";

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-2">
          Portfólio
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold mb-3">
          Tipos de projetos que podemos construir com você.
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm md:text-base mb-8">
          Alguns cenários que mostram como seus serviços podem ganhar uma cara nova e processos
          podem ser otimizados com automação e dados.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4 flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-indigo-300">
              Site + agendamento
            </span>
            <h3 className="text-sm font-semibold">
              Barbearia com agenda online e portfólio de cortes
            </h3>
            <p className="text-[13px] text-slate-400">
              Página apresentando serviços, equipe, fotos de cortes e botão de agendamento integrado
              ao WhatsApp ou ferramenta de agenda.
            </p>
            <p className="text-[11px] text-slate-500 mt-auto">
              Objetivo: aumentar agendamentos, profissionalizar a marca e facilitar o contato.
            </p>
          </article>

          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4 flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-indigo-300">
              WhatsApp + IA
            </span>
            <h3 className="text-sm font-semibold">
              Atendimento automatizado para vendas online
            </h3>
            <p className="text-[13px] text-slate-400">
              Bot que responde dúvidas frequentes, envia links de produtos, registra pedidos e
              notifica o time em casos específicos.
            </p>
            <p className="text-[11px] text-slate-500 mt-auto">
              Objetivo: reduzir tempo de resposta e não perder oportunidades por falta de retorno.
            </p>
          </article>

          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4 flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-indigo-300">
              Dashboard financeiro
            </span>
            <h3 className="text-sm font-semibold">
              Painel de resultados para acompanhar o negócio
            </h3>
            <p className="text-[13px] text-slate-400">
              Visão de faturamento, custos, lucro, inadimplência e metas em um único painel que
              puxa dados automaticamente.
            </p>
            <p className="text-[11px] text-slate-500 mt-auto">
              Objetivo: dar clareza rápida para decisões de preço, corte de gasto e campanhas.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
