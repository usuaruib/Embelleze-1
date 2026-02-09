
import React from 'react';
import { COURSES } from '../constants';

export const Courses: React.FC = () => {
  return (
    <section id="cursos" className="py-32 bg-accent/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-4 block">Academy</span>
            <h2 className="font-serif text-5xl md:text-6xl font-medium text-dark leading-tight">
              Especializações que <br /> transformam destinos
            </h2>
          </div>
          <p className="text-gray-400 font-light max-w-xs md:text-right">
            Curadoria exclusiva de cursos desenvolvidos para quem busca a perfeição técnica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {COURSES.map((course) => (
            <div 
              key={course.id} 
              className="bg-white rounded-[32px] overflow-hidden transition-all duration-500 hover:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.1)] group flex flex-col h-full"
            >
              <div className={`bg-gradient-to-br ${course.gradient} pt-16 pb-12 px-10 text-white relative`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full transform group-hover:scale-110 transition-transform duration-700"></div>
                <h3 className="font-serif text-3xl font-medium relative z-10 leading-tight group-hover:translate-x-2 transition-transform duration-500">
                  {course.title}
                </h3>
              </div>
              
              <div className="p-10 flex flex-col flex-grow">
                <ul className="space-y-4 mb-12 flex-grow">
                  {course.modules.map((mod, idx) => (
                    <li key={idx} className="flex items-center text-gray-500 text-sm font-light">
                      <span className="w-1.5 h-1.5 bg-primary/30 rounded-full mr-3 group-hover:bg-primary transition-colors"></span>
                      {mod}
                    </li>
                  ))}
                </ul>
                
                <a 
                  href={`https://wa.me/5545999999999?text=Olá! Gostaria de detalhes sobre a formação de ${course.title}`}
                  className="inline-block w-full text-center py-5 rounded-2xl border border-dark/5 text-dark text-xs font-bold uppercase tracking-[0.2em] hover:bg-dark hover:text-white transition-all duration-500"
                >
                  Consultar Vagas
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
