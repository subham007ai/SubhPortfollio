import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { routes } from "@/lib/routes";
import SocialDock from "./SocialDock";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top inset">
        <div className="footer-identity">
          <h2>{profile.name}</h2>
          <p>{profile.role}</p>
          <p>Based in {profile.city}</p>
          <nav className="footer-links" aria-label="Footer navigation">
            {routes.map(route => (
              <Link key={route.href} href={route.href} className="editorial-link">
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-reach">
          <p className="footer-availability"><i aria-hidden="true" />{profile.availability}</p>
          <a className="footer-mail editorial-link" href={"mailto:" + profile.email}>
            <Mail size={15} />
            <span>{profile.email}</span>
          </a>
          <SocialDock />
        </div>
      </div>
      <div className="footer-bottom-band">
        <div className="footer-bottom inset">
          <span>© {Math.max(2027, new Date().getFullYear())} {profile.name}</span>
          <a href="#top" className="back-to-top pressable" data-sfx="keycap">
            <span>Back to top</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
