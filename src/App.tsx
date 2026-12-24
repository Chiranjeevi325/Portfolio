import { useEffect, useState } from 'react';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';
import { Navigation } from './sections/Navigation';
import { Footer } from './sections/Footer';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    // The browser looks for #section before React has drawn it, so go there now.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });

    // The active section is whichever one crosses a line 40% down the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );
    document.querySelectorAll('main > section').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navigation activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
