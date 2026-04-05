import { useEffect } from 'react';
import Cursor   from './components/Cursor.jsx';
import Navbar   from './components/Navbar.jsx';
import Hero     from './components/Hero.jsx';
import About    from './components/About.jsx';
import Skills   from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Contact  from './components/Contact.jsx';
import Footer   from './components/Footer.jsx';
import useReveal from './hooks/useReveal.js';
import './App.css';

export default function App() {
  useReveal();

  // Re-run reveal when dynamic content loads
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('visible');
        }
      });
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
