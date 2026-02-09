
import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Differentials } from './components/Differentials';
import { Courses } from './components/Courses';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { WhatsAppFloating } from './components/WhatsAppFloating';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header scrolled={scrolled} />
      <main className="flex-grow">
        <Hero />
        <Differentials />
        <Courses />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
};

export default App;
