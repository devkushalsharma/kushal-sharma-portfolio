import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© 2026 {profile.name} — {profile.role}</p>
        <div><span>Built with clean code.</span><a href="#top" aria-label="Back to top"><ArrowUp size={15} /></a></div>
      </div>
    </footer>
  );
}