import React from "react";
import Logo3D from "./Logo3D";

const Hero = () => {
  return (
    <header className="pt-10 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-slate-900/70 border border-slate-700/70 backdrop-blur-xl rounded-3xl shadow-hunt-glow px-6 py-8 md:px-10 md:py-10 grid md:grid-cols-[1.7fr,1.3fr] gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/50 text-emerald-200 text-xs mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(34,197,94,0.4)]" />
              Code Hunt Technology • Studio Tech &amp; Automação
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-3">
              Sites, automações e dashboards{" "}
              <span className="bg-gradient-to-r from-hunt-green to-hunt-cyan bg-clip-text text-transparent">
                sob medida para o seu negócio
              </span>.
            </h1>

            <p className="text-slate-300/90 text-sm md:text-base leading-relaxed max-w-xl mb-6">
              Desenvolvemos experiências digitais que transformam negócios locais em referências
              modernas: landing pages, fluxos automatizados com IA e dashboards em Power BI que
              mostram, em segundos, o que está acontecendo na sua operação.
            </p>

            <div className="flex flex-wrap gap-3 mb-4">
              <a
                href="#portfolio"
                className="px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-hunt-green to-hunt-cyan text-slate-950 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-400/40 transition-transform hover:-translate-y-0.5"
              >
                Ver portfólio
              </a>
              <a
                href="#contato"
                className="px-5 py-2.5 rounded-full text-sm font-semibold border border-slate-600/80 bg-slate-900/80 hover:border-hunt-green hover:bg-slate-900 transition"
              >
                Falar sobre um projeto
              </a>
            </div>

            <p className="text-[11px] md:text-xs text-slate-500">
              <strong>Code Hunt</strong> — tecnologia de ponta com linguagem simples, pensada para
              donos de negócios que não têm tempo a perder.
            </p>
          </div>

          <aside className="relative flex justify-center items-center">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-500/20 via-transparent to-cyan-500/20 blur-3xl -z-10" />
            <div className="bg-slate-900/80 border border-slate-700/80 rounded-2xl px-4 py-4 md:px-5 md:py-5 w-full max-w-xs mx-auto flex flex-col gap-3">
              <div className="w-full">
                <Logo3D />
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] text-slate-300/90">
                <span className="px-2 py-1 rounded-full bg-slate-900/80 border border-slate-700/70">
                  Landing pages que convertem
                </span>
                <span className="px-2 py-1 rounded-full bg-slate-900/80 border border-slate-700/70">
                  Automação WhatsApp + IA
                </span>
                <span className="px-2 py-1 rounded-full bg-slate-900/80 border border-slate-700/70">
                  Dashboards Power BI
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Estruturas pensadas para gerar contatos, economizar tempo com tarefas repetitivas
                e dar visão clara dos resultados.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
};

export default Hero;
