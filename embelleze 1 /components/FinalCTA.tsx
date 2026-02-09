
import React from 'react';

export const FinalCTA: React.FC = () => {
  return (
    <section id="matricula" className="py-24 bg-brand-gradient relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 0 L100 100 M100 0 L0 100" stroke="white" strokeWidth="0.1" fill="none" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center text-white">
        <span className="inline-block px-6 py-2 bg-white/10 rounded-full text-xs font-bold uppercase tracking-[0.3em] mb-8 border border-white/20">
          Oportunidade Única
        </span>
        
        <h2 className="font-serif text-5xl md:text-7xl font-bold mb-8 leading-tight">
          Sua vez de <br /> <span className="italic font-normal">brilhar</span> no mercado.
        </h2>
        
        <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto opacity-80 font-light">
          Não deixe seu sonho para depois. O mercado da beleza não para de crescer e Cascavel precisa de novos especialistas.
        </p>
        
        <div className="flex flex-col items-center gap-8">
          <a 
            href="https://wa.me/5545999999999?text=Olá! Gostaria de transformar minha carreira no Instituto Embelleze. Como faço minha matrícula?"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-primary px-12 py-6 rounded-full font-extrabold text-lg uppercase tracking-wider shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:scale-105 transition-all group"
          >
            <svg className="w-6 h-6 mr-3 fill-current text-green-500" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.767 0 1.267.405 2.436 1.091 3.393L6.442 18.5l3.29-.91c.883.473 1.889.743 2.956.743 3.181 0 5.767-2.586 5.767-5.767s-2.586-5.767-5.767-5.767zm3.336 8.237c-.144.405-.833.738-1.159.789-.327.051-.734.093-2.148-.485-1.815-.741-2.981-2.586-3.071-2.706-.09-.12-.734-.974-.734-1.868 0-.895.468-1.332.636-1.511.168-.18.369-.225.492-.225h.354c.112 0 .261.002.378.283.121.291.414 1.011.45 1.083.036.072.06.155.012.251-.048.096-.072.155-.144.239-.072.084-.153.189-.219.254-.075.075-.153.155-.066.305.087.15.387.639.831 1.033.57.508 1.051.666 1.201.741.15.075.239.063.327-.039.087-.102.378-.441.48-.591.102-.15.204-.126.342-.075.138.051.879.414 1.033.492.153.078.255.117.291.18.036.063.036.363-.108.768z" />
            </svg>
            Quero ser Aluno agora
          </a>
          
          <p className="flex items-center justify-center gap-3 text-sm font-semibold tracking-widest uppercase opacity-70">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></span>
            Consultores Disponíveis em Cascavel
          </p>
        </div>
      </div>
    </section>
  );
};
