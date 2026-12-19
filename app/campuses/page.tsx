import SchoolPhoto from "@/components/editorial/school-photo";
import type { Metadata } from "next";
import Link from "next/link";
import { campusAddress, extensionCampusAddress, extensionCampusGrades, extensionCampusMap } from "@/lib/content/editorial";

export const metadata: Metadata = {
  title: "Campuses",
  description: "Visit our Main and Extension campuses in Taguig.",
  alternates: { canonical: "/campuses" },
  openGraph: { type: "website", title: "Campuses", description: "Visit our Main and Extension campuses in Taguig.", url: "/campuses", siteName: "Spring of Virtue Integrated School", images: ["/svis/culture.webp"] },
};

export default function Page() {
  return (
    <>
      <section className={"subhero "}>
        <div className={"breadcrumb shell"}>
          <Link href={"/"}>{"Home"}</Link>
          <span aria-hidden={"true"}>{"/"}</span>
          <span>{"Campuses"}</span>
        </div>
        <div className={"shell subhero-grid "}>
          <div>
            <p className={"kicker"}>{"Campuses"}</p>
            <h1>
              {"Two campuses."}
              <br />
              <em>{"One school community."}</em>
            </h1>
            <p className={"subhero-desc"}>
              {
                "Visit Spring of Virtue in Pinagsama, Taguig. Plan your visit and confirm campus details with the school office."
              }
            </p>
          </div>
          <figure>
            <SchoolPhoto
              src={"/svis/hero2.webp"}
              alt={"SVIS Main Campus"}
              loading={"lazy"}
              decoding={"async"}
            />
          </figure>
        </div>
      </section>
      <section className={"section"}>
        <div className={"shell campus-detail-grid"}>
          <article>
            <p className={"kicker"}>{"Main Campus"}</p>
            <h2>{"Our main school office."}</h2>
            <p>
              {campusAddress}
            </p>
            <p>
              {
                "Admissions inquiries and official school transactions are handled here."
              }
            </p>
            <div className={"actions"}>
              <a
                className={"button"}
                href={
                  "https://www.google.com/maps/search/?api=1&query=Spring+of+Virtue+Integrated+School+Pinagsama+Taguig"
                }
                target={"_blank"}
                rel={"noopener"}
              >
                {"Get directions"}
              </a>
              <Link className={"text-link"} href={"/contact-us"}>
                {"Contact office"}
              </Link>
            </div>
          </article>
          <article>
            <p className={"kicker"}>{"Extension Campus"}</p>
            <h2>{"Growing our community."}</h2>
            <p>{extensionCampusAddress}</p>
            <p>{extensionCampusGrades}</p>
            <p>
              {
                "Contact the school office to arrange visits and confirm class availability. Official transactions remain at the Main Campus."
              }
            </p>
            <div className="actions">
              <a className="button" href={extensionCampusMap} target="_blank" rel="noopener noreferrer">Get directions</a>
              <Link className="text-link" href="/contact-us">Contact office</Link>
            </div>
          </article>
        </div>
      </section>
      <section className={"section soft"}>
        <div className={"shell editorial-split"}>
          <div>
            <h2>{"Before you visit."}</h2>
          </div>
          <div className={"faq-list"}>
            <details>
              <summary>
                {"Where should I go for official transactions?"}
                <span aria-hidden={"true"}>{"+"}</span>
              </summary>
              <p>{"Please visit the Main Campus for official transactions."}</p>
            </details>
            <details>
              <summary>
                {"Which campus offers my child’s grade level?"}
                <span aria-hidden={"true"}>{"+"}</span>
              </summary>
              <p>
                {
                  "The Extension Campus serves Elementary to High School. Contact the school to confirm class availability and campus assignments."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Can I arrange a campus visit?"}
                <span aria-hidden={"true"}>{"+"}</span>
              </summary>
              <p>
                {
                  "Please contact the office to ask about visiting hours and arrangements."
                }
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className={"page-callout"}>
        <div className={"shell"}>
          <div>
            <h2>{"Have a question?"}</h2>
            <p>{"Reach out to the school office to plan your visit."}</p>
          </div>
          <Link className={"button"} href={"/contact-us"}>
            {"Contact SVIS"}
          </Link>
        </div>
      </section>
    </>
  );
}
