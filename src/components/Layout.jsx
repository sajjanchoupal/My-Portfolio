import { useEffect, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation, profile } from '../data/portfolio.js';

export function asset(file) {
  return './' + file;
}

export function ResumeLink({ className = 'button secondary', children = 'Download CV' }) {
  return <a className={className} href={asset(profile.resume)} download>
    <ArrowDownToLine size={17} aria-hidden="true" /> {children}
  </a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const update = () => {
      const sections = [...document.querySelectorAll('main section[id]')];
      const current = sections.filter(el => el.getBoundingClientRect().top <= 145).at(-1);
      setActive(current?.id || 'home');
    };
    const close = event => { if (event.key === 'Escape') setOpen(false); };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('keydown', close);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('keydown', close);
    };
  }, []);
  return (
    <header className="header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="Sajjan Choupal, home">
          <span className="brand-mark">SC<span>.</span></span>
          <span className="brand-text">SAJJAN<span>CHOUPAL</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Main navigation" className={open ? 'nav-links active-menu' : 'nav-links'}>
          {navigation.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#contact" aria-current={active === 'contact' ? 'location' : undefined} onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <a className="button nav-cta" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
      </div>
    </header>
  );
}

export function Section({ id, title, description, children, className = '' }) {
  return (
    <section id={id} className={'section container ' + className}>
      <div className="section-heading reveal">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </section>
  );
}

export function Tags({ items }) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
}
