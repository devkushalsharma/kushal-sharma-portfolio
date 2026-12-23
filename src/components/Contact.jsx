import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section className="section section-contact" id="contact">
      <div className="container">
        <SectionHeading number="06" eyebrow="HAVE AN OPPORTUNITY?" title="Let's build something together." description="I'm actively exploring .NET Full Stack Developer opportunities." />
        <div className="contact-panel">
          <div className="contact-main">
            <p className="mini-label">OPEN TO THE NEXT CHALLENGE</p>
            <h3>Have a role in mind?<br /><span>I'd love to hear about it.</span></h3>
            <p>If you're hiring, looking for a developer to join your engineering team, or interested in discussing a potential opportunity, I'd be happy to connect.</p>
            <a className="button button-light" href={`mailto:${profile.email}`}>Get in Touch <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-details">
            <a href={`mailto:${profile.email}`}><span className="contact-icon"><Mail size={17} /></span><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={15} /></a>
            <a href={`tel:${profile.phoneHref}`}><span className="contact-icon"><Phone size={17} /></span><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight size={15} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon">in</span><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={15} /></a>
            <div className="contact-location"><MapPin size={15} />{profile.location} · {profile.relocation}</div>
          </div>
        </div>
      </div>
    </section>
  );
}