
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ContentSection from './components/ContentSection';
import Compatibility from './components/Compatibility';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Partners from './components/Partners';
import Pricing from './components/Pricing';
import Reseller from './components/Reseller';
import Security from './components/Security';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import GeminiAssistant from './components/GeminiAssistant';
import PlansPage from './components/PlansPage';
import ResellerPage from './components/ResellerPage';
import SupportPage from './components/SupportPage';
import HomeFAQ from './components/HomeFAQ';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [currentView, setCurrentView] = useState<'home' | 'plans' | 'reseller' | 'support'>('home');

  useEffect(() => {
    if (currentView !== 'home') {
      window.scrollTo(0, 0);
      return;
    }

    const handleScroll = () => {
      const sections = ['home', 'conteudo', 'planos', 'revenda', 'suporte'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          if (scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const navigateTo = (view: 'home' | 'plans' | 'reseller' | 'support', sectionId?: string) => {
    setCurrentView(view);
    if (view === 'home' && sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-amber-500/30">
      <Header 
        activeSection={activeSection} 
        currentView={currentView} 
        onNavigate={navigateTo} 
      />
      
      <main className="transition-opacity duration-300">
        {currentView === 'home' && (
          <>
            <section id="home" className="scroll-mt-20">
              <Hero onNavigate={navigateTo} />
            </section>

            <section id="conteudo" className="py-20 bg-[#0d0d0f] scroll-mt-20">
              <ContentSection />
            </section>

            <HowItWorks />
            
            <Compatibility />
            
            <Testimonials />
            
            <Partners />

            <section id="planos" className="py-20 bg-[#0d0d0f] scroll-mt-20">
              <Pricing />
            </section>

            <section className="bg-black">
              <HomeFAQ />
            </section>

            <section id="revenda" className="py-20 border-t border-zinc-800 scroll-mt-20">
              <Reseller onNavigate={navigateTo} />
            </section>

            <section id="suporte" className="py-20 bg-[#0d0d0f] scroll-mt-20">
              <Security />
            </section>
          </>
        )}

        {currentView === 'plans' && <PlansPage />}
        {currentView === 'reseller' && <ResellerPage />}
        {currentView === 'support' && <SupportPage />}
      </main>

      <Footer onNavigate={navigateTo} />
      
      <WhatsAppButton />
      <GeminiAssistant />
    </div>
  );
};

export default App;
