
import React from 'react';

interface HeaderProps {
  scrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  // Link direto para o arquivo do Google Drive fornecido pelo usuário
  const googleDriveLogo = "https://lh3.googleusercontent.com/d/15QORSm0BPOPp9AgYbDGNYe7D7n2mAEJK";
  
  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-zinc-900/95 py-2 shadow-2xl backdrop-blur-md' : 'bg-zinc-900/80 py-4 md:py-5 backdrop-blur-sm'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center">
          <a href="#" className="block transition-transform hover:scale-105 active:scale-95 duration-300">
            <img 
              src={googleDriveLogo} 
              alt="Instituto Embelleze Cascavel" 
              className="max-w-[160px] md:max-w-[210px] h-auto object-contain"
              onError={(e) => {
                // Fallback caso o link do drive falhe
                (e.target as HTMLImageElement).src = 'https://www.institutoembelleze.com/images/logos/logo-ie.png';
                // Removemos o filtro de brilho/inversão para manter as cores originais da marca no fallback também
                (e.target as HTMLImageElement).onerror = () => {
                   (e.target as HTMLImageElement).style.display = 'none';
                   const parent = (e.target as HTMLImageElement).parentElement;
                   if (parent && !parent.querySelector('.logo-fallback')) {
                     const fallback = document.createElement('div');
                     fallback.className = 'logo-fallback font-sans font-black text-xl tracking-tighter text-white flex flex-col leading-none';
                     fallback.innerHTML = 'INSTITUTO <span class="text-primary text-base">EMBELLEZE</span>';
                     parent.appendChild(fallback);
                   }
                };
              }}
            />
          </a>
        </div>
        
        <nav className="flex items-center gap-4 md:gap-10">
          <div className="hidden lg:flex items-center space-x-10 text-[11px] font-extrabold uppercase tracking-[0.2em] text-white">
            <a href="#cursos" className="hover:text-primary transition-all relative group">
              Cursos
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#depoimentos" className="hover:text-primary transition-all relative group">
              Histórias
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#matricula" className="hover:text-primary transition-all relative group">
              Matrícula
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
          
          <a 
            href="#matricula" 
            className="bg-primary text-white text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] px-6 md:px-8 py-3 rounded-full hover:bg-white hover:text-primary transition-all duration-500 shadow-lg shadow-black/20 active:scale-95"
          >
            Matricule-se
          </a>
        </nav>
      </div>
    </header>
  );
};
