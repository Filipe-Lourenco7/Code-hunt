import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950/90">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
        <span>© {year} Code Hunt Technology. Todos os direitos reservados.</span>
        <span>Desenvolvido por Filipe &amp; Caio • Studio Tech &amp; Automação.</span>
      </div>
    </footer>
  );
};

export default Footer;
