import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="section section-contact" id="contact">
      <div className="container">
        <SectionHeading number="06" eyebrow="HAVE AN OPPORTUNITY?" title="Let's build something useful." description="I'm open to discussing .NET Full Stack Developer opportunities and engineering teams where I can contribute and keep growing." />
        <div className="contact-panel">
          <div className="contact-main">
            <p className="mini-label">OPEN TO THE NEXT CHALLENGE</p>
            <h3>Have a role in mind?<br /><span>Let's talk about it.</span></h3>
            <p>If you're hiring, looking for a developer to join your engineering team, or interested in discussing a potential opportunity, I'd be happy to connect.</p>
            <a className="button button-light" href={`mailto:${profile.email}?subject=${encodeURIComponent("Professional opportunity")}`}>Send an email <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-details">
            <div className="contact-email-row">
              <a href={`mailto:${profile.email}`}><span className="contact-icon"><Mail size={17} /></span><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={15} /></a>
              <button className="copy-email" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Copied" : "Copy"}</button>
            </div>
            <a href={`tel:${profile.phoneHref}`}><span className="contact-icon"><Phone size={17} /></span><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight size={15} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon">in</span><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={15} /></a>
            <div className="contact-location"><MapPin size={15} />{profile.location} · {profile.relocation}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
