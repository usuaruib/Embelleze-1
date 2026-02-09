
import React from 'react';
import { Course, Testimonial, Differential } from './types';

export const COURSES: Course[] = [
  {
    id: 'cabeleireiro',
    title: 'Cabeleireiro Profissional',
    modules: ['Cortes Modernos', 'Colorimetria Avançada', 'Mechas e Luzes', 'Alisamentos', 'Penteados', 'Tricologia'],
    gradient: 'from-[#E91E63] to-[#6A1B9A]'
  },
  {
    id: 'barbeiro',
    title: 'Barbeiro Profissional',
    modules: ['Cortes Masculinos', 'Design de Barba', 'Barbear Tradicional', 'Visagismo', 'Coloração Capilar'],
    gradient: 'from-[#1a1a1a] to-[#4a4a4a]'
  },
  {
    id: 'manicure',
    title: 'Manicure e Pedicure',
    modules: ['Esmaltação', 'Nail Art', 'Alongamento em Gel', 'Blindagem', 'Spa dos Pés'],
    gradient: 'from-[#6A1B9A] to-[#BA68C8]'
  },
  {
    id: 'maquiagem',
    title: 'Maquiagem Profissional',
    modules: ['Social e Noivas', 'Contorno e Iluminação', 'Sobrancelhas', 'Automaquiagem'],
    gradient: 'from-[#C2185B] to-[#7B1FA2]'
  },
  {
    id: 'sobrancelhas',
    title: 'Designer de Sobrancelhas',
    modules: ['Visagismo e Simetria', 'Depilação Egípcia', 'Aplicação de Henna', 'Micropigmentação'],
    gradient: 'from-[#E91E63] to-[#FF4081]'
  },
  {
    id: 'depilacao',
    title: 'Depilação Profissional',
    modules: ['Cera Quente e Fria', 'Técnicas Egípcias', 'Linha Facial', 'Pós-depilação'],
    gradient: 'from-[#7B1FA2] to-[#E91E63]'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Mariana Silva',
    role: 'Cabeleireira',
    text: 'O Instituto Embelleze mudou minha vida! Hoje tenho meu próprio salão e sou reconhecida na cidade.',
    avatar: 'M'
  },
  {
    id: 2,
    name: 'Juliana Oliveira',
    role: 'Designer Sobrancelhas',
    text: 'Sempre sonhei em trabalhar com beleza. O suporte dos professores foi fundamental para minha confiança.',
    avatar: 'J'
  },
  {
    id: 3,
    name: 'Rafael Costa',
    role: 'Barbeiro',
    text: 'Fiz o curso de barbeiro e não me arrependo! Já saí com propostas de emprego de barbearias famosas.',
    avatar: 'R'
  },
  {
    id: 4,
    name: 'Camila Ferreira',
    role: 'Manicure',
    text: 'A estrutura da escola é incrível! Os materiais são de primeira e as aulas práticas são o diferencial.',
    avatar: 'C'
  },
  {
    id: 5,
    name: 'Paulo Santos',
    role: 'Cabeleireiro',
    text: 'Estava desempregado e o curso foi minha salvação. Hoje sustento minha família com minha arte.',
    avatar: 'P'
  },
  {
    id: 6,
    name: 'Amanda Rodrigues',
    role: 'Maquiadora',
    text: 'Fiz vários cursos de maquiagem, mas o Embelleze foi o mais completo e profissional que já vi.',
    avatar: 'A'
  }
];

export const DIFFERENTIALS: Differential[] = [
  { id: 1, icon: '🎓', title: 'Certificação Nacional', description: 'Diploma reconhecido em todo o território brasileiro.' },
  { id: 2, icon: '👨‍🏫', title: 'Professores Especialistas', description: 'Aprenda com quem realmente vive o mercado da beleza.' },
  { id: 3, icon: '💼', title: 'Aulas Práticas', description: 'Mão na massa desde as primeiras semanas de curso.' },
  { id: 4, icon: '🌟', title: 'Suporte Profissional', description: 'Orientação para carreira e abertura do seu próprio negócio.' },
  { id: 5, icon: '📱', title: 'Material Didático', description: 'Conteúdo atualizado e acesso a plataforma digital exclusiva.' },
  { id: 6, icon: '⭐', title: 'Tradição e Qualidade', description: 'Mais de 20 anos formando os melhores profissionais.' }
];
