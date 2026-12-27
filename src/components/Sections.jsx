import { ArrowUpRight, Award, Braces, Cloud, Database, GraduationCap, Mail, MapPin, Server, Terminal, Workflow } from 'lucide-react';
import { profile, roles, skillGroups, education, certifications } from '../data/portfolio.js';
import { ResumeLink, Section, Tags } from './Layout.jsx';

const icons = { server: Server, code: Braces, cloud: Cloud, database: Database, terminal: Terminal, workflow: Workflow };

export function About() {
  return <Section id="about" title="About me">
    <div className="about-grid reveal">
      <div className="about-copy"><p>{profile.about}</p><p>{profile.aboutMore}</p></div>
      <div className="domain-panel">
        <h3>Industry experience</h3>
        {['Healthcare', 'Insurance', 'Banking & financial services'].map(domain => <div key={domain}><span className="domain-dot" />{domain}</div>)}
      </div>
    </div>
  </Section>;
}

export function Experience() {
  return <Section id="experience" title="Professional experience" description="Building enterprise software across the full development lifecycle.">
    <div className="timeline">
      {roles.map(role => (
        <article className="experience-card reveal" key={role.company}>
          <div className="timeline-mark" aria-hidden="true" />
          <div className="experience-top">
            <div className="company-mark">{role.initials}</div>
            <div className="company-info"><h3>{role.title}</h3><p>{role.company} <span>· {role.location}</span></p></div>
            <div className="date-block"><span>{role.period}</span>{role.current && <span className="current-label"><i /> Current role</span>}</div>
          </div>
          <ul>{role.points.map(point => <li key={point}>{point}</li>)}</ul>
          <Tags items={role.stack} />
        </article>
      ))}
    </div>
  </Section>;
}

export function Skills() {
  return <Section id="skills" title="Technical toolkit" description="Languages, frameworks and tools I use to build and deliver software.">
    <div className="skill-grid">
      {skillGroups.map(group => {
        const Icon = icons[group.icon];
        return <article className="skill-card reveal" key={group.title}><Icon size={23} aria-hidden="true" /><h3>{group.title}</h3><Tags items={group.items} /></article>;
      })}
    </div>
  </Section>;
}

export function Education() {
  return <Section id="education" title="Education & certifications">
    <div className="education-grid reveal">
      <article className="education-card">
        <GraduationCap size={30} aria-hidden="true" />
        <p className="period">{education.period}</p>
        <h3>{education.degree}</h3>
        <p>{education.school}</p>
        <p className="muted">{education.location}</p>
      </article>
      <div className="certifications">
        {certifications.map(cert => <article key={cert.name} className="certificate">
          <Award size={23} aria-hidden="true" />
          <div><h3>{cert.name}</h3><p>{cert.detail}</p></div>
        </article>)}
      </div>
    </div>
  </Section>;
}

export function Contact() {
  return <Section id="contact" title="Let’s connect">
    <div className="contact-panel reveal">
      <div>
        <h3>Have a conversation about<br />engineering and technology.</h3>
        <p>Connect with me for professional opportunities and collaboration.</p>
        <span className="location"><MapPin size={17} /> {profile.location}</span>
      </div>
      <div className="contact-links">
        <a className="button primary" href={'mailto:' + profile.email}><Mail size={18} /> Email me <ArrowUpRight size={17} /></a>
        <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17} /></a>
        <ResumeLink />
      </div>
    </div>
  </Section>;
}
