import SchoolPhoto from "@/components/editorial/school-photo";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "ESC, SHS Voucher & TLC Scholarships in Taguig | SVIS",
  description: "Explore ESC tuition assistance, Senior High School vouchers and the TLC Scholarship Program at SVIS in Taguig. Contact the school for eligibility.",
  path: "/scholarships",
  image: "/svis/svis-junior-high-2026.webp",
});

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
      <section className="section">
        <div className="shell editorial-split">
          <div>
            <h2>Comparing financial assistance.</h2>
            <p>Start with the learner&apos;s grade level, then confirm the current program rules with the school.</p>
          </div>
          <div className="long-copy">
            <p>Read our guide to the <Link className="text-link" href="/guides/esc-grant-metro-manila-2027-2028">ESC grant amounts for SY 2027–2028</Link>.</p>
            <h3>Junior High School: ESC</h3>
            <p>Families considering Grade 7 should ask whether Educational Service Contracting slots are available and how to apply. If the learner is already receiving ESC assistance at another school, ask the registrar what documentation is needed when transferring and whether the assistance can continue. Do not treat enrollment as confirmation that a grant has been awarded.</p>
            <h3>Senior High School: Voucher Program</h3>
            <p>For Grade 11 or Grade 12, ask whether the learner qualifies for the Senior High School Voucher Program, which documents are needed and the value applicable to the learner. Confirm the school&apos;s current strand offerings before making an enrollment decision. Request a calculation showing the tuition and fees separately from any confirmed voucher assistance.</p>
            <h3>TLC Scholarship</h3>
            <p>Unlike ESC and the SHS Voucher Program, TLC is a separate scholarship opportunity offered through a partnership. Ask SVIS whether applications are currently open, what benefits apply for the school year, which applicants qualify and whether assistance can be combined with other programs.</p>
            <h3>Questions to ask before applying</h3>
            <ul className="check-list">
              <li>Which program applies to the intended grade and school year?</li>
              <li>What are the confirmed eligibility requirements, available slots and deadlines?</li>
              <li>Which expenses are covered, and what remains payable by the family?</li>
              <li>Which records are needed, and where should they be submitted securely?</li>
            </ul>
            <p>Program rules and amounts may change. The school office can help confirm the current details before you submit documents or commit to fees.</p>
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
