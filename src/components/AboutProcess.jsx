import React from "react";

const AboutProcess = () => {
  return (
    <section id="sobre" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-2">
          Quem está por trás
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold mb-3">
          Filipe &amp; Caio: tecnologia com foco em negócios reais.
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm md:text-base mb-8">
          A Code Hunt Technology nasce da vontade de entregar soluções de nível profissional para
          negócios locais e empresas que estão se estruturando no digital.
        </p>

        <div className="grid gap-5 md:grid-cols-[1.4fr,1.6fr]">
          <article className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-5">
            <h3 className="text-sm font-semibold mb-2">Sobre a Code Hunt</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed mb-3">
              Somos um estúdio tech focado em desenvolvimento web, automações e dados. Cada projeto
              é feito na medida certa: nem engessado demais, nem complexo a ponto de você não usar
              depois.
            </p>
            <ul className="text-[13px] text-slate-400 space-y-1.5">
              <li>• Experiência com sites, integrações de API, n8n e dashboards em Power BI.</li>
              <li>• Linguagem simples, acesso direto a quem está construindo o projeto.</li>
              <li>• Projetos pensados para crescer junto com seu momento de negócio.</li>
            </ul>
          </article>

          <article
            id="processo"
            className="bg-slate-900/70 border border-slate-700/80 rounded-2xl p-5"
          >
            <h3 className="text-sm font-semibold mb-2">Como funciona trabalhar com a gente</h3>
            <p className="text-[13px] text-slate-400 leading-relaxed mb-3">
              Organizamos o projeto em etapas claras, com prazos e entregas definidas, para você
              saber sempre em que ponto está.
            </p>
            <ul className="text-[13px] text-slate-400 space-y-2">
              <li>
                <span className="font-semibold text-slate-100 mr-1.5">1. Descoberta</span>
                Conversa rápida para entender seu negócio, público e objetivo.
              </li>
              <li>
                <span className="font-semibold text-slate-100 mr-1.5">2. Proposta</span>
                Alinhamos escopo, investimento, prazos e o que será entregue em cada fase.
              </li>
              <li>
                <span className="font-semibold text-slate-100 mr-1.5">3. Criação</span>
                Desenvolvimento do site, automação ou dashboard com feedbacks ao longo do caminho.
              </li>
              <li>
                <span className="font-semibold text-slate-100 mr-1.5">4. Entrega</span>
                Publicação, treinamento básico e ajustes finos após começar a usar.
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default AboutProcess;
