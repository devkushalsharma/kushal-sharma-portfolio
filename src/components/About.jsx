import { summary, highlights } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import { Check } from "lucide-react";

export default function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="About me" description="A little about my background and the work I do." />
        <div className="about-grid">
          <div className="about-copy">
            <p>{summary}</p>
          </div>
          <div className="about-highlights">
            <p className="mini-label">WHAT I BRING TO A TEAM</p>
            <ul>
              {highlights.map((item) => <li key={item}><Check size={15} />{item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}