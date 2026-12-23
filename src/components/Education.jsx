import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading number="05" eyebrow="ACADEMIC BACKGROUND" title="Education" description="The academic foundations behind my continued learning." />
        <div className="education-grid">
          {education.map((item, index) => (
            <article className="education-card" key={item.degree}>
              <div className="education-icon"><GraduationCap size={21} /></div>
              <div className="education-content">
                <div className="education-meta"><span>0{index + 1} / EDUCATION</span><span>{item.status}</span></div>
                <h3>{item.degree}</h3>
                {item.focus && <p className="education-focus">{item.focus}</p>}
                <p>{item.institution}</p>
                {item.location && <p className="education-location">{item.location}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}