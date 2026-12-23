import { ArrowUpRight, Layers3 } from "lucide-react";
import { projects } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section className="section section-muted" id="projects">
      <div className="container">
        <SectionHeading number="04" eyebrow="SELECTED WORK" title="Projects" description="A selection of applications and engineering solutions I have worked on." />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className={`project-card project-card-${index + 1}`} key={project.number}>
              <div className="project-top"><span className="project-number">{project.number} / 05</span><span className="project-category">{project.category}</span></div>
              <div className="project-mark" aria-hidden="true"><span>{project.mark}</span><Layers3 size={18} /></div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-card-foot"><span>FULL-STACK DEVELOPMENT</span><ArrowUpRight size={16} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}