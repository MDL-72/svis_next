import SchoolPhoto from "@/components/editorial/school-photo";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { AdmissionsInquiry } from "@/components/editorial/inquiry";

export const metadata = pageMetadata({
  title: "Admissions 2027–2028 in Taguig | SVIS",
  description: "Planning enrollment for SY 2027–2028? Explore Kindergarten to Grade 12 at SVIS in Taguig and ask about school requirements, fees, schedules and slots.",
  path: "/admissions",
  image: "/svis/svis-student-community.jpg",
});

export default function Page() {
  return (
    <>
      <section className={"subhero "}>
        <div className={"breadcrumb shell"}>
          <Link href={"/"}>{"Home"}</Link>
          <span aria-hidden={"true"}>{"/"}</span>
          <span>{"Admissions"}</span>
        </div>
        <div className={"shell subhero-grid "}>
          <div>
            <p className={"kicker"}>{"Admissions"}</p>
            <h1>
              {"Your next"}
              <br />
              <em>{"chapter starts here."}</em>
            </h1>
            <p className={"subhero-desc"}>
              {
                "Planning for School Year 2027–2028? Find the right program and contact the school for current enrollment information."
              }
            </p>
          </div>
          <figure>
            <SchoolPhoto
              src={"/svis/svis-student-community.jpg"}
              alt={"SVIS students and educators"}
              loading={"lazy"}
              decoding={"async"}
            />
          </figure>
        </div>
      </section>
      <section className={"section"}>
        <div className={"shell admission-layout"}>
          <div>
            <h2>{"How to get started."}</h2>
            <div className={"steps"}>
              <article>
                <strong>{"01"}</strong>
                <div>
                  <h3>{"Choose an academic level"}</h3>
                  <p>
                    {
                      "Explore Kindergarten, Elementary, Junior High or Senior High."
                    }
                  </p>
                  <Link className={"text-link"} href={"/academics"}>
                    {"Compare programs"}
                  </Link>
                </div>
              </article>
              <article>
                <strong>{"02"}</strong>
                <div>
                  <h3>{"Contact the registrar"}</h3>
                  <p>
                    {
                      "Confirm requirements, enrollment dates, fees, available slots and your campus."
                    }
                  </p>
                </div>
              </article>
              <article>
                <strong>{"03"}</strong>
                <div>
                  <h3>{"Prepare for enrollment"}</h3>
                  <p>
                    {
                      "Follow the school’s official instructions and arrange your transaction at the Main Campus."
                    }
                  </p>
                </div>
              </article>
            </div>
          </div>
          <aside className={"inquiry-panel"}>
            <p className={"kicker"}>{"Admissions inquiry"}</p>
            <h3>{"Let’s find the right program."}</h3>
            <p>
              {
                "Chat with the school about enrollment, requirements and the program you are interested in."
              }
            </p>
            <AdmissionsInquiry />
            <p className={"source-note"}>
              {"Messages are sent only when you choose to send them in Messenger. Please do not include sensitive student information."}
            </p>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="shell editorial-split">
          <div>
            <h2>Prepare for your admissions inquiry.</h2>
            <p>A checklist for parents and guardians considering SVIS for School Year 2027–2028.</p>
          </div>
          <div className="long-copy">
            <div className="faq-list">
              <details open>
                <summary>Choose a grade level and campus<span aria-hidden="true">+</span></summary>
                <p>SVIS offers Kindergarten through Grade 12. The Extension Campus serves Elementary through High School, while official transactions are handled at the Main Campus. Before planning a visit, ask the registrar which campus can accommodate the intended grade, and compare travel time and class schedule with your family&apos;s routine.</p>
              </details>
              <details>
                <summary>Ask for the full enrollment checklist<span aria-hidden="true">+</span></summary>
                <p>Explain whether the learner is entering school for the first time, continuing at SVIS or transferring from another school. Ask for the applicable enrollment dates, document list, fees, payment schedule, and any orientation or assessment requirements. Confirm which records need originals and which may be copies before making a trip to the office.</p>
                <p><Link className="text-link" href="/guides/school-enrollment-documents-checklist">See the enrollment documents guide</Link></p>
              </details>
              <details>
                <summary>Plan your school expenses<span aria-hidden="true">+</span></summary>
                <p>Ask the school for a breakdown of tuition, other fees, books, uniforms and other expected expenses. If you are considering ESC, the Senior High School Voucher Program or TLC scholarship support, ask about eligibility, deadlines and how assistance affects your remaining balance. Do not assume an assistance amount until the school confirms it.</p>
              </details>
              <details>
                <summary>Keep the inquiry secure<span aria-hidden="true">+</span></summary>
                <p>Use the school&apos;s published contact channels for initial inquiries. Give only the grade level, school year and the questions you need answered. Do not send a child&apos;s identification documents, grades, medical records or other confidential details through a public comment or unverified account.</p>
              </details>
            </div>
            <Link className="text-link" href="/campuses">Find the Main and Extension campuses</Link>
          </div>
        </div>
      </section>
      <section className={"section soft"}>
        <div className={"shell editorial-split"}>
          <div>
            <h2>
              {"Frequently asked"}
              <br />
              <em>{"questions."}</em>
            </h2>
            <p>{"Information for prospective families."}</p>
          </div>
          <div className={"faq-list"}>
            <details>
              <summary>
                {"How do I enroll?"}
                <span aria-hidden={"true"}>{"+"}</span>
              </summary>
              <p>
                {
                  "Contact the school office with the student’s intended grade and school year. The office can confirm the enrollment process, schedules, required documents and available slots."
                }
              </p>
            </details>
            <details>
              <summary>
                {"What documents should I prepare?"}
                <span aria-hidden={"true"}>{"+"}</span>
              </summary>
              <p>
                {
                  "Ask the registrar for the official list for your grade level. You may want to have the learner’s previous school records and identity documents ready for discussion; exact requirements depend on the applicant."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Can I inquire about scholarships?"}
                <span aria-hidden={"true"}>{"+"}</span>
              </summary>
              <p>
                {
                  "Yes. Ask about available ESC, Senior High School voucher and TLC scholarship assistance, including eligibility and the application process."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Where are school transactions handled?"}
                <span aria-hidden={"true"}>{"+"}</span>
              </summary>
              <p>
                {
                  "School transactions are handled at the Main Campus in Pinagsama Village. The Extension Campus serves Elementary to High School. Contact the school to confirm class availability."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Is enrollment for 2027–2028 open?"}
                <span aria-hidden={"true"}>{"+"}</span>
              </summary>
              <p>
                {
                  "Please contact the school for the confirmed enrollment calendar."
                }
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className={"page-callout"}>
        <div className={"shell"}>
          <div>
            <h2>{"Explore financial assistance."}</h2>
            <p>
              {
                "Ask about the programs and eligibility requirements for your child."
              }
            </p>
          </div>
          <Link className={"button"} href={"/scholarships"}>
            {"See scholarships"}
          </Link>
        </div>
      </section>
    </>
  );
}
