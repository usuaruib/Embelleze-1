
import React from 'react';
import { DIFFERENTIALS } from '../constants';

export const Differentials: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-dark mb-6">
            O Padrão <span className="text-primary italic">Embelleze</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {DIFFERENTIALS.map((item) => (
            <div key={item.id} className="flex gap-6 group">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-accent flex items-center justify-center text-3xl group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-primary/30">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-dark mb-3 uppercase tracking-tight">{item.title}</h3>
                <p className="text-gray-500 font-light leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
