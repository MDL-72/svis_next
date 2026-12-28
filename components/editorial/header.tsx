"use client";

import SchoolPhoto from "@/components/editorial/school-photo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  ["/about-us", "About"],
  ["/academics", "Academics"],
  ["/scholarships", "Scholarships"],
  ["/guides", "Guides"],
  ["/news-and-events", "News & Events"],
  ["/campuses", "Campuses"],
  ["/contact-us", "Contact"],
] as const;

export default function EditorialHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="school-header b full-header">
      <div className="school-nav shell">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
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
        <div
          className={`navgroup${open ? " open" : ""}`}
          id="school-navigation"
        >
          <nav aria-label="School navigation">
            {navigation.map(([href, title]) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  pathname === href || pathname?.startsWith(href + "/")
                    ? "page"
                    : undefined
                }
                onClick={() => setOpen(false)}
              >
                {title}
              </Link>
            ))}
            <Link
              className="mobile-admissions"
              href="/admissions"
              onClick={() => setOpen(false)}
            >
              Admissions
            </Link>
          </nav>
        </div>
        <Link
          className="button"
          href="/admissions"
          aria-current={pathname === "/admissions" ? "page" : undefined}
        >
          Admissions
        </Link>
        <button
          className="mobile-nav"
          type="button"
          aria-controls="school-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
