import { summary, highlights } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import { Check, Compass, Workflow } from "lucide-react";

export default function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Engineering with a reason" description="I care about the purpose behind a feature—not just getting it to work, but understanding the problem it is meant to solve." />
        <div className="about-grid">
          <div className="about-copy">
            <p>{summary}</p>
            <p className="about-why">My approach is to understand the workflow first, then build the right connection between the user interface, APIs, and data. That helps me focus on software that is understandable, maintainable, and useful to the people relying on it.</p>
          </div>
          <div className="about-highlights">
            <p className="mini-label">WHAT I BRING TO A TEAM</p>
            <ul>{highlights.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
          </div>
        </div>
        <div className="principles-grid">
          <article><span><Compass size={18} /></span><h3>Start with the why</h3><p>Understand the user or business workflow before choosing how to implement a feature.</p></article>
          <article><span><Workflow size={18} /></span><h3>Think end to end</h3><p>Consider frontend behaviour, API contracts, and database operations as one connected experience.</p></article>
          <article><span><Check size={18} /></span><h3>Make it dependable</h3><p>Value clear code, validation, useful logs, and practical debugging—not just the happy path.</p></article>
        </div>
      </div>
    </section>
  );
}
