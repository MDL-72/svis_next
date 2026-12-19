import SchoolPhoto from "@/components/editorial/school-photo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Academic Programs",
  description: "Explore Kindergarten, Elementary, Junior High and Senior High.",
  alternates: { canonical: "/academics" },
  openGraph: { type: "website", title: "Academic Programs", description: "Explore Kindergarten, Elementary, Junior High and Senior High.", url: "/academics", siteName: "Spring of Virtue Integrated School", images: ["/svis/culture.webp"] },
};

export default function Page() {
  return (
    <>
      <section className={"subhero navy-hero"}>
        <div className={"breadcrumb shell"}>
          <Link href={"/"}>{"Home"}</Link>
          <span aria-hidden={"true"}>{"/"}</span>
          <span>{"Academics"}</span>
        </div>
        <div className={"shell subhero-grid "}>
          <div>
            <p className={"kicker"}>{"Academics"}</p>
            <h1>
              {"Every stage."}
              <br />
              <em>{"New possibilities."}</em>
            </h1>
            <p className={"subhero-desc"}>
              {
                "Explore the learning journey from Kindergarten to Senior High School."
              }
            </p>
          </div>
          <figure>
            <SchoolPhoto
              src={"/svis/commencement.webp"}
              alt={"SVIS moving-up and commencement ceremony"}
              loading={"lazy"}
              decoding={"async"}
            />
          </figure>
        </div>
      </section>
      <section className={"section"}>
        <div className={"shell"}>
          <div className={"program-jump"}>
            <a href={"#kindergarten"}>
              {"Kinder"}
              <small>{"Kindergarten I & II"}</small>
            </a>
            <a href={"#elementary"}>
              {"Elementary"}
              <small>{"Grades 1–6"}</small>
            </a>
            <a href={"#junior-high"}>
              {"Junior High"}
              <small>{"Grades 7–10"}</small>
            </a>
            <a href={"#senior-high"}>
              {"Senior High"}
              <small>{"Grades 11–12"}</small>
            </a>
          </div>
          <div className={"program-details"}>
            <article id={"kindergarten"} className={"program-detail"}>
              <figure>
                <SchoolPhoto
                  src={"/svis/svis-kindergarten-2026.webp"}
                  alt={"SVIS school activity"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </figure>
              <div>
                <p className={"kicker"}>{"Kindergarten I & II"}</p>
                <h2>{"Kindergarten"}</h2>
                <p>
                  {
                    "Build early learning foundations through guided play, routines and discovery."
                  }
                </p>
                <ul className={"check-list"}>
                  <li>{"Guided play and classroom routines"}</li>
                  <li>{"Early literacy and numeracy"}</li>
                  <li>{"Social interaction and creative activities"}</li>
                </ul>
                <Link
                  className={"button"}
                  href={"/admissions?level=Kindergarten"}
                >
                  {"Ask about this program"}
                </Link>
              </div>
            </article>
            <article id={"elementary"} className={"program-detail"}>
              <figure>
                <SchoolPhoto
                  src={"/svis/svis-elementary-2026.webp"}
                  alt={"SVIS school activity"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </figure>
              <div>
                <p className={"kicker"}>{"Grades 1–6"}</p>
                <h2>{"Elementary"}</h2>
                <p>
                  {
                    "Develop core knowledge, confidence and curiosity across foundational subjects."
                  }
                </p>
                <ul className={"check-list"}>
                  <li>{"Foundational reading, writing and mathematics"}</li>
                  <li>{"Learning across core subjects"}</li>
                  <li>{"Developing independence and good study habits"}</li>
                </ul>
                <Link
                  className={"button"}
                  href={"/admissions?level=Elementary"}
                >
                  {"Ask about this program"}
                </Link>
              </div>
            </article>
            <article id={"junior-high"} className={"program-detail"}>
              <figure>
                <SchoolPhoto
                  src={"/svis/svis-junior-high-2026.webp"}
                  alt={"SVIS school activity"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </figure>
              <div>
                <p className={"kicker"}>{"Grades 7–10"}</p>
                <h2>{"Junior High School"}</h2>
                <p>
                  {
                    "Strengthen subject knowledge, independence and critical thinking."
                  }
                </p>
                <ul className={"check-list"}>
                  <li>{"Building deeper subject knowledge"}</li>
                  <li>{"Collaborative learning and critical thinking"}</li>
                  <li>{"Preparation for Senior High School"}</li>
                </ul>
                <Link
                  className={"button"}
                  href={"/admissions?level=Junior%20High%20School"}
                >
                  {"Ask about this program"}
                </Link>
              </div>
            </article>
            <article id={"senior-high"} className={"program-detail"}>
              <figure>
                <SchoolPhoto
                  src={"/svis/svis-senior-high-2026.webp"}
                  alt={"SVIS school activity"}
                  loading={"lazy"}
                  decoding={"async"}
                />
              </figure>
              <div>
                <p className={"kicker"}>{"Grades 11–12"}</p>
                <h2>{"Senior High School"}</h2>
                <p>
                  {
                    "Prepare for higher education and the next steps after graduation."
                  }
                </p>
                <ul className={"check-list"}>
                  <li>{"Academic track: HUMSS and GAS listed by DepEd NCR"}</li>
                  <li>{"Preparation for higher education"}</li>
                  <li>
                    {"Inquiry about current strand and campus availability"}
                  </li>
                </ul>
                <Link
                  className={"button"}
                  href={"/admissions?level=Senior%20High%20School"}
                >
                  {"Ask about this program"}
                </Link>
              </div>
            </article>
          </div>
          <p className={"source-note"}>
            {"Senior High School track details: "}
            <a
              href={"https://www.depedncr.com.ph/senior-high-school/"}
              target={"_blank"}
              rel={"noopener"}
            >
              {"DepEd NCR listing"}
            </a>
            {
              ". Confirm grade levels, strand offerings and campus assignments with the school office."
            }
          </p>
        </div>
      </section>
      <section className={"page-callout"}>
        <div className={"shell"}>
          <div>
            <h2>{"Ready for the next step?"}</h2>
            <p>
              {"Learn how to inquire about admission and financial assistance."}
            </p>
          </div>
          <Link className={"button"} href={"/admissions"}>
            {"Admissions guide"}
          </Link>
        </div>
      </section>
    </>
  );
}
