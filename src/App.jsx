import React from "react";
import BackgroundLogo from "./components/BackgroundLogo";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Benefits from "./components/Benefits";
import Portfolio from "./components/Portfolio";
import AboutProcess from "./components/AboutProcess";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="relative min-h-screen text-slate-100">
      <BackgroundLogo />

      <main className="relative z-10">
        <Hero />
        <Services />
        <Benefits />
        <Portfolio />
        <AboutProcess />
        <CTA />
      </main>

      <Footer />
    </div>
  );
};

export default App;
