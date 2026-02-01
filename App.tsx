
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceSection from './components/Experience';
import EducationSection from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar activeSection={activeSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="about" className="py-20 bg-white">
          <About />
        </section>

        <section id="skills" className="py-20 bg-slate-50">
          <Skills />
        </section>

        <section id="projects" className="py-20 bg-white">
          <Projects />
        </section>

        <div className="bg-slate-50 grid grid-cols-1 lg:grid-cols-2 gap-0">
            <section id="experience" className="py-20 px-4 md:px-12 lg:px-20 border-r border-slate-200">
              <ExperienceSection />
            </section>
            <section id="education" className="py-20 px-4 md:px-12 lg:px-20">
              <EducationSection />
            </section>
        </div>

        <section id="contact" className="py-20 bg-slate-900 text-white">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
