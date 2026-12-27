import { ArrowDownRight, ChartNoAxesCombined, HeartPulse, ShieldCheck, Layers3, Plus, Minus } from 'lucide-react';
import { projects } from '../data/portfolio.js';
import { Section, Tags } from './Layout.jsx';

const projectIcons = { finance: ChartNoAxesCombined, health: HeartPulse, wellness: ShieldCheck };

// Abstract domain illustrations, not actual client product screenshots.
function ProjectVisual({ type }) {
  const Icon = projectIcons[type];
  return <div className={'project-visual ' + type} aria-hidden="true">
    <div className="visual-grid" />
    <div className="project-orbit p-orbit-one" />
    <div className="project-orbit p-orbit-two" />
    <div className="project-symbol"><Icon size={42} strokeWidth={1.5} /></div>
    <span className="visual-chip"><Layers3 size={14} /> Microservices</span>
    <div className="visual-corner"><ArrowDownRight size={18} /></div>
  </div>;
}

function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <ProjectVisual type={project.visual} />
      <div className="project-content">
        <p className="project-domain">{project.domain}</p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <Tags items={project.stack} />
        <details className="case-details">
          <summary>
            <span>My contributions</span>
            <Plus className="plus" size={18} /><Minus className="minus" size={18} />
          </summary>
          <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        </details>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Selected projects" description="Enterprise applications across financial services, healthcare and insurance.">
      <div className="project-grid">{projects.map(project => <ProjectCard project={project} key={project.id} />)}</div>
    </Section>
  );
}
