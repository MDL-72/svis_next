import Analytics from "./analytics";
import { guides } from "@/lib/content/guides";
import SchoolPhoto from "@/components/editorial/school-photo";
import Link from "next/link";
import {
  stories,
  campusAddress,
  extensionCampusAddress,
  contactEmail,
  facebookUrl,
} from "@/lib/content/editorial";

import { messengerUrl } from "@/lib/content/inquiry";

const links = [
  ["/about-us", "About"],
  ["/academics", "Academics"],
  ["/admissions", "Admissions"],
  ["/scholarships", "Scholarships"],
  ["/guides", "Guides for parents"],
  ["/news-and-events", "News & Events"],
  ["/campuses", "Campuses"],
  ["/contact-us", "Contact"],
];

export default function EditorialFooter() {
  const gaId = process.env.VERCEL_ENV === "production" && process.env.GA_MEASUREMENT_ID;
  const pages = {
    "/": "SVIS Home",
    ...Object.fromEntries(links),
    "/privacy-policy": "Privacy policy",
    "/data-deletion": "Data deletion",
    ...Object.fromEntries(guides.map(g => [`/guides/${g.slug}`, g.title])),
    ...Object.fromEntries(stories.filter(s => !s.sourceOnly).map(s => [`/news-and-events/${s.id}`, "School news"])),
  };
  return (
    <footer className="school-footer">
      <div className="shell foot-inner">
        <div>
          <Link className="brand" href="/">
            <SchoolPhoto
              src="/svis/logo.png"
              alt="SVIS crest"
              width={54}
              height={54}
            />
            <div>
              <strong>Spring of Virtue</strong>
              <small>Integrated School, Inc.</small>
            </div>
          </Link>
          <p>God-centered education in Taguig City since 2008.</p>
        </div>
        <div className="foot-links">
          <h3>Explore SVIS</h3>
          {links.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Connect with us</h3>
          <p><strong>Main Campus</strong><br />{campusAddress}</p>
          <p><strong>Extension Campus</strong><br />{extensionCampusAddress}</p>
          <a href="tel:+639178389940">0917 838 9940</a>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <a href={messengerUrl} target="_blank" rel="noopener noreferrer">Message us on Messenger</a>
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
            Official Facebook page
          </a>
        </div>
      </div>
      <div className="shell foot-bottom">
        <span>© {new Date().getFullYear()} Spring of Virtue Integrated School, Inc.</span>
        {gaId && <Analytics id={gaId} pages={pages} />}
        <nav className="footer-privacy" aria-label="Privacy">
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/data-deletion">Data deletion</Link>
        </nav>
      </div>
    </footer>
  );
}
