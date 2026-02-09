
import React from 'react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            O que nossos alunos dizem
          </h2>
          <p className="text-gray-400">Histórias reais de sucesso que começaram aqui.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div key={test.id} className="bg-[#222] p-8 rounded-[20px] border border-white/5 hover:border-primary/50 transition-all">
              <div className="flex text-yellow-500 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="text-lg">★</span>
                ))}
              </div>
              
              <p className="text-gray-300 italic mb-8 leading-relaxed">
                "{test.text}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-beauty-gradient rounded-full flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg">
                  {test.avatar}
                </div>
                <div>
                  <h4 className="text-white font-bold">{test.name}</h4>
                  <p className="text-primary text-sm font-medium">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
