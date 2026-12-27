import { ArrowRight, ArrowUpRight, Braces, Cloud, Database, MapPin, Server, Workflow } from 'lucide-react';
import { profile, highlights } from '../data/portfolio.js';
import { asset, ResumeLink } from './Layout.jsx';

function ProfileVisual() {
  return (
    <div className="hero-visual">
      <div className="portrait-container">
        <div className="abstract-shape shape-1" />
        <div className="abstract-shape shape-2" />
        <div className="abstract-shape shape-3" />
        <div className="portrait-wrapper">
          {profile.portrait ? <img src={asset(profile.portrait)} alt={profile.name} className="portrait-image" /> : <span className="avatar-initials" aria-label="Portrait placeholder">{profile.initials}</span>}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="role-line"><span /> Software Engineer at {profile.currentCompany}</p>
          <h1>Sajjan<br /><span>Choupal<span className="name-dot">.</span></span></h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-description">{profile.summary}</p>
          <div className="hero-actions">
            <a href="#projects" className="button primary">Explore my work <ArrowRight size={18} /></a>
            <ResumeLink />
          </div>
          <div className="hero-meta">
            <span><MapPin size={16} /> {profile.location}</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <ProfileVisual />
      </div>
      <div className="container stats-row">
        {highlights.map(item => <div className="stat" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
      </div>
    </section>
  );
}
