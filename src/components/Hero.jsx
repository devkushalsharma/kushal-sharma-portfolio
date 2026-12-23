import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" />{profile.availability}<span className="availability-divider">/</span>Open to opportunities</div>
          <p className="hero-kicker">HELLO, I'M {profile.name.toUpperCase()}</p>
          <h1>{profile.role}<span className="hero-period">.</span></h1>
          <p className="hero-lead">{profile.headline}</p>
          <p className="hero-stack">{profile.specialization}</p>
          <div className="hero-meta">
            <span><MapPin size={15} />{profile.location}</span>
            <span className="meta-separator">·</span>
            <span>{profile.relocation}</span>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">View Experience <ArrowDownRight size={17} /></a>
            <a
              className="button button-secondary"
              href={`${import.meta.env.BASE_URL}${encodeURIComponent(profile.resume)}`}
              download="Kushal-Sharma-Resume.pdf"
              aria-label="Download Kushal Sharma resume"
            >
              Download Resume <Download size={16} />
            </a>
          </div>
          <div className="quick-links" aria-label="Contact links">
            <a href={`mailto:${profile.email}`} aria-label="Send email"><Mail size={16} /><span>Email</span></a>
            <a href={`tel:${profile.phoneHref}`} aria-label="Call phone number"><Phone size={16} /><span>Phone</span></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile"><Linkedin size={16} /><span>LinkedIn</span><ArrowUpRight size={12} /></a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustrative code panel">
          <div className="terminal-top">
            <div className="terminal-dots"><i /><i /><i /></div>
            <span>kushal.dev / profile.cs</span>
            <span className="terminal-language">C#</span>
          </div>
          <div className="terminal-body">
            <div className="code-line"><span className="line-no">01</span><span><b className="syntax-purple">public class</b> <b className="syntax-blue">Developer</b></span></div>
            <div className="code-line"><span className="line-no">02</span><span>{"{"}</span></div>
            <div className="code-line indent"><span className="line-no">03</span><span><b className="syntax-purple">public string</b> Name = <b className="syntax-green">"Kushal Sharma"</b>;</span></div>
            <div className="code-line indent"><span className="line-no">04</span><span><b className="syntax-purple">public string</b> Focus = <b className="syntax-green">".NET + Angular"</b>;</span></div>
            <div className="code-line indent"><span className="line-no">05</span><span><b className="syntax-purple">public bool</b> Available = <b className="syntax-orange">true</b>;</span></div>
            <div className="code-line"><span className="line-no">06</span><span>{"}"}</span></div>
            <div className="terminal-rule" />
            <div className="terminal-caption"><span className="terminal-prompt">›</span> Turning ideas into dependable software<span className="cursor" /></div>
          </div>
          <div className="visual-foot">
            <span><span className="status-dot" /> Available for new opportunities</span>
            <span>IND / 2026</span>
          </div>
          <div className="hero-index">01 — INTRODUCTION</div>
        </div>
      </div>
      <div className="container hero-bottomline"><span>FULL-STACK ENGINEERING</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span></div>
    </section>
  );
}