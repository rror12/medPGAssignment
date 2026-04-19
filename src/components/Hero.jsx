import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="h-screen w-full flex flex-col justify-center items-center text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy via-[#1e3a5f] to-brand-navy z-0"></div>
      
      {/* Sleek placeholder for car image overlay */}
      <div className="absolute inset-0 opacity-40 z-0 bg-[url('https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>

      <div className="z-10 px-4">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-4">
          NEXARA <span className="text-brand-cyan">MOTORS</span>
        </h1>
        <p className="text-xl md:text-3xl text-gray-300 font-light mb-12">
          Move Beyond. Move Nexara.
        </p>
        
        <div className="flex gap-4 justify-center">
          <a 
            href="#models" 
            className="bg-brand-cyan text-brand-navy px-8 py-4 rounded-full font-bold hover:bg-brand-cyan/80 transition shadow-[0_0_15px_rgba(0,212,255,0.3)] text-lg"
          >
            Explore Models
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
