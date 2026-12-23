import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Layers3, Search, X } from "lucide-react";
import { projects } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const categories = ["All", ...new Set(projects.map((project) => project.category))];

function ProjectDetails({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="project-dialog-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
        <div className="project-dialog-top">
          <span className="eyebrow">{project.number} / CASE STUDY</span>
          <button className="icon-button" onClick={onClose} aria-label="Close project details"><X size={19} /></button>
        </div>
        <p className="project-category">{project.category}</p>
        <h2 id="project-dialog-title">{project.title}</h2>
        <p className="project-dialog-intro">{project.description}</p>
        <div className="case-study-grid">
          <article><span className="case-study-label">01 / WHY IT WAS NEEDED</span><h3>The problem</h3><p>{project.problem}</p></article>
          <article><span className="case-study-label">02 / WHAT I WORKED ON</span><h3>My contribution</h3><p>{project.contribution}</p></article>
          <article><span className="case-study-label">03 / TECHNICAL REASONING</span><h3>Engineering approach</h3><p>{project.engineeringDecision}</p></article>
          <article><span className="case-study-label">04 / WHY IT MATTERS</span><h3>Practical value</h3><p>{project.value}</p></article>
        </div>
        <div className="project-dialog-stack"><strong>TECHNOLOGIES</strong><div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
      </section>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => projects.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    const searchable = [project.title, project.description, project.category, ...project.stack].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  }), [activeCategory, query]);

  return (
    <section className="section section-muted" id="projects">
      <div className="container">
        <SectionHeading number="04" eyebrow="SELECTED WORK" title="Projects with purpose" description="Explore the problem behind each solution, the work I contributed, and the engineering choices that shaped it." />
        <div className="project-tools">
          <label className="project-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or technologies" aria-label="Search projects or technologies" /></label>
          <div className="project-filters" aria-label="Filter projects">
            {categories.map((category) => <button key={category} className={activeCategory === category ? "filter-chip active" : "filter-chip"} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category}>{category}</button>)}
          </div>
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top"><span className="project-number">{project.number} / 05</span><span className="project-category">{project.category}</span></div>
              <div className="project-mark" aria-hidden="true"><span>{project.mark}</span><Layers3 size={18} /></div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.problem}</p>
              </div>
              <div className="project-tags">{project.stack.slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-card-foot"><span>WHY · APPROACH · VALUE</span><button onClick={() => setSelectedProject(project)} aria-label={`Read case study: ${project.title}`}>Explore case study <ArrowUpRight size={15} /></button></div>
            </article>
          ))}
        </div>
        {filteredProjects.length === 0 && <p className="empty-projects">No projects match that search. Try another keyword or select “All”.</p>}
      </div>
      {selectedProject && <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
