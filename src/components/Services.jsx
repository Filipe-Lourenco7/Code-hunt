import React from "react";

const Services = () => {
  return (
    <section id="servicos" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-2">
          Serviços
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold mb-3">
          Tudo que a sua presença digital precisa em um só lugar.
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm md:text-base mb-8">
          Não é só “um site” ou “um dashboard”. É um ecossistema digital conectado à sua realidade:
          site, atendimento, dados e automações trabalhando em conjunto.
        </p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4 flex flex-col gap-2">
            <span className="text-[11px] uppercase text-emerald-300 tracking-[0.18em]">
              Sites profissionais
            </span>
            <h3 className="text-sm font-semibold">Landing pages que vendem</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed">
              Layout moderno, carregamento rápido e foco total em transformar visitas em contatos
              e agendamentos.
            </p>
            <p className="text-[11px] text-slate-500 mt-auto">
              Ideal para barbearias, clínicas, academias, restaurantes e marcas pessoais.
            </p>
          </article>

          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4 flex flex-col gap-2">
            <span className="text-[11px] uppercase text-emerald-300 tracking-[0.18em]">
              Automações &amp; IA
            </span>
            <h3 className="text-sm font-semibold">WhatsApp e fluxos automatizados</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed">
              Bots inteligentes, integrações com n8n e APIs para atendimento, funil de vendas e
              disparos sem esforço manual.
            </p>
            <p className="text-[11px] text-slate-500 mt-auto">
              Menos tempo respondendo o básico, mais tempo no que realmente gera resultado.
            </p>
          </article>

          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4 flex flex-col gap-2">
            <span className="text-[11px] uppercase text-emerald-300 tracking-[0.18em]">
              Power BI &amp; dados
            </span>
            <h3 className="text-sm font-semibold">Dashboards que você entende</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed">
              Painéis visuais mostrando faturamento, custos, ticket médio e recorrência de clientes
              sem precisar virar “analista de dados”.
            </p>
            <p className="text-[11px] text-slate-500 mt-auto">
              Conecta com ERPs, planilhas e outros sistemas que você já usa.
            </p>
          </article>

          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-4 flex flex-col gap-2">
            <span className="text-[11px] uppercase text-emerald-300 tracking-[0.18em]">
              Consultoria tech
            </span>
            <h3 className="text-sm font-semibold">Estratégia digital sem tecniquês</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed">
              Ajudamos a decidir o que faz sentido fazer agora, o que pode esperar e onde investir
              para ter retorno de verdade.
            </p>
            <p className="text-[11px] text-slate-500 mt-auto">
              Reuniões pontuais ou acompanhamento contínuo, como fizer mais sentido.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Services;
