import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import { experiences } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading number="03" eyebrow="WHERE I'VE WORKED" title="Professional experience" description="My professional journey in full-stack software development." />
        <div className="timeline">
          {experiences.map((job, index) => (
            <article className="timeline-item" key={job.company}>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-date">{job.date}<span className="timeline-count">0{index + 1}</span></div>
              <div className="experience-card">
                <div className="experience-title-row">
                  <div><p className="experience-company">{job.company} <ArrowUpRight size={13} /></p><h3>{job.role}</h3></div>
                  <span className="experience-location"><BriefcaseBusiness size={14} />{job.location}</span>
                </div>
                <div className="experience-stack">{job.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <ul className="experience-list">{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}