import { useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Header } from './components/Layout.jsx';
import { Hero } from './components/Hero.jsx';
import { About, Experience, Skills, Education, Contact } from './components/Sections.jsx';
import { Projects } from './components/Projects.jsx';
import { profile } from './data/portfolio.js';

function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = [...document.querySelectorAll('.reveal')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });
    for (const element of elements) {
      // Do not hide initial visible content or actively focused elements.
      if (element.getBoundingClientRect().top > window.innerHeight) element.classList.add('reveal-pending');
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      elements.forEach(element => element.classList.remove('reveal-pending'));
    };
  }, []);
}

export default function App() {
  useReveal();
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header />
    <main id="main">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
    <footer className="footer">
      <div className="container footer-content">
        <span>© {profile.name}</span>
        <a href="#home">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  </>;
}
