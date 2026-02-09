
import React from 'react';

export const Footer: React.FC = () => {
  const googleDriveLogo = "https://lh3.googleusercontent.com/d/15QORSm0BPOPp9AgYbDGNYe7D7n2mAEJK";

  return (
    <footer className="bg-footer text-gray-400 py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          {/* Info */}
          <div className="space-y-8">
            <img 
              src={googleDriveLogo} 
              alt="Logo" 
              className="max-w-[200px] brightness-0 invert opacity-80"
              onError={(e) => {
               (e.target as HTMLImageElement).src = 'https://www.institutoembelleze.com/images/logos/logo-ie.png';
              }}
            />
            <p className="text-sm leading-relaxed font-light">
              Transformando vidas através da educação e beleza. A maior rede de cursos profissionalizantes de beleza da América Latina, agora com força total em Cascavel-PR.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-white border border-white/10">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-white border border-white/10">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>

          {/* Cursos */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[12px]">Formações</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#cursos" className="hover:text-primary transition-colors">Cabeleireiro Profissional</a></li>
              <li><a href="#cursos" className="hover:text-primary transition-colors">Barbeiro de Elite</a></li>
              <li><a href="#cursos" className="hover:text-primary transition-colors">Maquiagem Profissional</a></li>
              <li><a href="#cursos" className="hover:text-primary transition-colors">Manicure & Pedicure</a></li>
              <li><a href="#cursos" className="hover:text-primary transition-colors">Designer de Sobrancelhas</a></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[12px]">Cascavel - PR</h4>
            <ul className="space-y-6 text-sm font-light">
              <li className="flex gap-3">
                <span className="text-primary font-bold">📍</span>
                <span>Av. Brasil, Centro<br/>Cascavel - PR</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">📞</span>
                <span>(45) 3000-0000</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">💬</span>
                <span>(45) 99999-9999</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">✉️</span>
                <span className="truncate">cascavel@institutoembelleze.com</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[12px]">Institucional</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Nossa História</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Trabalhe Conosco</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Portal do Aluno</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest font-bold">
          <p>© 2026 Instituto Embelleze Cascavel.</p>
          <p className="opacity-40">Transformando o mundo através da beleza</p>
        </div>
      </div>
    </footer>
  );
};
