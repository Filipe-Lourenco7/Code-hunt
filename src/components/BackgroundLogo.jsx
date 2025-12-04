import React from "react";
import logo from "../assets/logo.png";

const BackgroundLogo = () => {
  return (
    <div className="pointer-events-none fixed inset-0 flex items-center justify-center -z-10">
      <img
        src={logo}
        alt="Code Hunt logo grande"
        className="w-[70vw] max-w-[900px] opacity-10 blur-sm animate-pulse-slow"
      />
    </div>
  );
};

export default BackgroundLogo;
