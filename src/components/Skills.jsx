import { Code2, Database, PanelsTopLeft, ShieldCheck, Workflow } from "lucide-react";
import { skillGroups } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

const icons = { server: Code2, panels: PanelsTopLeft, database: Database, shield: ShieldCheck, workflow: Workflow };

export default function Skills() {
  return (
    <section className="section section-muted" id="skills">
      <div className="container">
        <SectionHeading number="02" eyebrow="TOOLS OF THE TRADE" title="Technical expertise" description="Technologies, tools, and engineering practices I work with." />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><span className="card-index">0{index + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}