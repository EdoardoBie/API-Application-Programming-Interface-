import React, { useState } from 'react';
import { Section } from './types';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { TheorySection } from './components/TheorySection';
import { ComparisonSection } from './components/ComparisonSection';
import { DeepDiveSection } from './components/DeepDiveSection';
import { InteractiveConsole } from './components/InteractiveConsole';
import { Challenges } from './components/Challenges';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>(Section.HERO);

  const scrollToSection = (section: Section) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-dark-900 min-h-screen text-slate-100 font-sans selection:bg-brand-500/30 relative overflow-x-hidden">
      {/* Global Background Elements */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none bg-[size:40px_40px] bg-grid-pattern [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-600/10 rounded-full blur-[100px] mix-blend-screen animate-float"></div>
      </div>

      <Navigation activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="relative z-10">
        <section id={Section.HERO}>
          <Hero onStart={() => scrollToSection(Section.THEORY)} />
        </section>

        <section id={Section.THEORY}>
          <TheorySection />
        </section>

        {/* New Horizontal Section */}
        <section id={Section.COMPARISONS}>
          <ComparisonSection />
        </section>

        {/* New Grid Section */}
        <section id={Section.DEEP_DIVE}>
          <DeepDiveSection />
        </section>

        <section id={Section.PRACTICE}>
          <InteractiveConsole />
        </section>

        <section id={Section.CHALLENGES}>
          <Challenges />
        </section>
      </main>

      <Footer />
    </div>
  );
}