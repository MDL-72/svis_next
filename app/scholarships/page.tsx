import SchoolPhoto from "@/components/editorial/school-photo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Scholarships",
  description: "Explore financial assistance available through SVIS.",
  alternates: { canonical: "/scholarships" },
  openGraph: { type: "website", title: "Scholarships", description: "Explore financial assistance available through SVIS.", url: "/scholarships", siteName: "Spring of Virtue Integrated School", images: ["/svis/culture.webp"] },
};

export default function Page() {
  return (
    <>
      <section className={"subhero gold-hero"}>
        <div className={"breadcrumb shell"}>
          <Link href={"/"}>{"Home"}</Link>
          <span aria-hidden={"true"}>{"/"}</span>
          <span>{"Scholarships"}</span>
        </div>
        <div className={"shell subhero-grid "}>
          <div>
            <p className={"kicker"}>{"Scholarships"}</p>
            <h1>
              {"Make education"}
              <br />
              <em>{"within reach."}</em>
            </h1>
            <p className={"subhero-desc"}>
              {
                "Explore scholarship and government assistance options available through the school."
              }
            </p>
          </div>
          <figure>
            <SchoolPhoto
              src={"/svis/svis-junior-high-2026.webp"}
              alt={"SVIS student activity"}
              loading={"lazy"}
              decoding={"async"}
            />
          </figure>
        </div>
      </section>
      <section className={"section"}>
        <div className={"shell"}>
          <div className={"b-section-title"}>
            <h2>
              {"Find the right"}
              <br />
              {"support."}
            </h2>
            <p>
              {
                "Availability and assistance amounts are subject to current program rules and school confirmation."
              }
            </p>
          </div>
          <div className={"award-list"}>
            <article>
              <div className={"award-mark"}>{"ESC"}</div>
              <div>
                <p className={"kicker"}>{"Junior High School"}</p>
                <h3>{"Educational Service Contracting"}</h3>
                <p>
                  {
                    "Government tuition assistance for eligible students in participating private schools."
                  }
                </p>
                <details>
                  <summary>
                    {"Eligibility and application "}
                    <span aria-hidden={"true"}>{"+"}</span>
                  </summary>
                  <p>
                    {
                      "Ask the school about eligibility, available slots, documentation and applicable grant amount."
                    }
                  </p>
                </details>
              </div>
              <Link
                className={"button"}
                href={"/admissions?level=Scholarship%20inquiry"}
              >
                {"Inquire"}
              </Link>
            </article>
            <article>
              <div className={"award-mark"}>{"SHS Voucher"}</div>
              <div>
                <p className={"kicker"}>{"Senior High School"}</p>
                <h3>{"Senior High School Voucher Program"}</h3>
                <p>
                  {
                    "Assistance toward Senior High School tuition for eligible learners."
                  }
                </p>
                <details>
                  <summary>
                    {"Eligibility and application "}
                    <span aria-hidden={"true"}>{"+"}</span>
                  </summary>
                  <p>
                    {
                      "Confirm voucher eligibility, application arrangements and the applicable amount with the school."
                    }
                  </p>
                </details>
              </div>
              <Link
                className={"button"}
                href={"/admissions?level=Scholarship%20inquiry"}
              >
                {"Inquire"}
              </Link>
            </article>
            <article>
              <div className={"award-mark"}>{"TLC"}</div>
              <div>
                <p className={"kicker"}>{"Scholarship applicants"}</p>
                <h3>{"TLC Scholarship Program"}</h3>
                <p>
                  {"SVIS has a partnership with the TLC Scholarship Program."}
                </p>
                <details>
                  <summary>
                    {"Eligibility and application "}
                    <span aria-hidden={"true"}>{"+"}</span>
                  </summary>
                  <p>
                    {
                      "Contact the school for the latest benefit details, application deadlines and requirements."
                    }
                  </p>
                </details>
              </div>
              <Link
                className={"button"}
                href={"/admissions?level=Scholarship%20inquiry"}
              >
                {"Inquire"}
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className={"section soft"}>
        <div className={"shell editorial-split"}>
          <div>
            <h2>{"Start with the school."}</h2>
          </div>
          <div className={"long-copy"}>
            <p>
              {
                "Before submitting documents, speak with the school to confirm your eligibility and which assistance programs apply to your intended grade. The school can provide current details on application dates, required records and available funding."
              }
            </p>
            <Link className={"button"} href={"/contact-us"}>
              {"Contact the school office"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
