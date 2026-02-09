
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-soft-pink-gradient relative overflow-hidden">
      {/* Elementos Orgânicos de Marca */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 xl:gap-24">
          
          <div className="lg:w-[60%] text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary">
                Matrículas Abertas em Cascavel
              </span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl xl:text-8xl font-bold text-dark mb-8 leading-[1.05] tracking-tight">
              A sua nova <br />
              <span className="italic font-normal text-primary">Carreira</span> de <br />
              <span className="text-brand-gradient">Sucesso</span> começa aqui.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              O <span className="font-semibold text-secondary">Instituto Embelleze</span> é o passaporte para o seu futuro. Aprenda com quem define as tendências e domine o mercado da beleza.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a 
                href="#cursos" 
                className="btn-brand text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-[0.15em] shadow-xl btn-glow"
              >
                Conhecer Formações
              </a>
              <a 
                href="#depoimentos" 
                className="bg-white border-2 border-primary/20 text-primary px-10 py-5 rounded-full font-bold text-sm uppercase tracking-[0.15em] hover:border-primary hover:bg-primary/5 transition-all"
              >
                Ver Depoimentos
              </a>
            </div>

            <div className="mt-12 flex justify-center lg:justify-start items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i + 20}`} alt="Aluno" className="w-12 h-12 rounded-full border-4 border-white shadow-sm object-cover" />
                ))}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-dark leading-none">+2 Milhões</p>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Alunos formados no Brasil</p>
              </div>
            </div>
          </div>

          <div className="lg:w-[40%] relative">
            <div className="relative z-10 animate-float">
              {/* Background Artístico do Retrato */}
              <div className="absolute -inset-4 bg-brand-gradient rounded-[50px] rotate-3 opacity-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=90" 
                alt="Profissional Embelleze" 
                className="relative z-10 w-full h-auto rounded-[40px] shadow-2xl object-cover aspect-[3/4]"
              />
              
              {/* Card Flutuante Embelleze */}
              <div className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 bg-white p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-20 border border-primary/5">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    ★
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-primary tracking-widest">Premium</p>
                    <p className="text-dark font-bold">Nota Máxima</p>
                  </div>
                </div>
                <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[100%]"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
