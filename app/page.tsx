import SchoolPhoto from "@/components/editorial/school-photo";
import { pageMetadata, websiteJsonLd } from "@/lib/seo";
import Link from "next/link";
import { campusAddress, extensionCampusAddress, extensionCampusGrades, extensionCampusMap } from "@/lib/content/editorial";
import HomeNews from "@/components/editorial/home-news";

export const metadata = pageMetadata({
  title: "Spring of Virtue Integrated School | Private School in Taguig",
  description: "SVIS is a God-centered private school in Pinagsama, Taguig, offering Kindergarten to Grade 12. Explore academic programs, admissions and scholarships.",
  path: "/",
  image: "/svis/culture.webp",
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className={"b-hero"}>
        <div className={"shell b-hero-grid"}>
          <div className={"b-hero-type"}>
            <p className={"kicker"}>{"Spring of Virtue Integrated School"}</p>
            <h1>
              {"Learn."}
              <br /> <span>{"Lead."}</span>
              <br />
              {"Live with"}
              <br />
              {"virtue."}
            </h1>
            <div className={"b-hero-bottom"}>
              <p>
                {
                  "God-centered education, Kindergarten to Grade 12, in Taguig City."
                }
              </p>
              <Link className={"button home-admissions"} href={"/admissions"}>
                {"Admissions 2027–2028"}
              </Link>
            </div>
          </div>
          <div className={"b-photo-composition"}>
            <figure className={"b-photo-main"}>
              <SchoolPhoto
                src={"/svis/culture.webp"}
                alt={
                  "SVIS students wearing Filipino traditional clothing for Buwan ng Wika"
                }
                loading="eager"
                fetchPriority="high"
                decoding={"async"}
              />
            </figure>
            <figure className={"b-photo-inset"}>
              <SchoolPhoto
                src={"/svis/commencement.webp"}
                alt={"SVIS students celebrating their commencement"}
                loading="eager"
                decoding={"async"}
              />
            </figure>
            <div className={"b-caption"}>{"Buwan ng Wika 2026"}</div>
            <div className={"sun-motif"} aria-hidden={"true"}></div>
          </div>
        </div>
      </section>
      <div className={"b-band"}>
        <div className={"shell"}>
          <Link href={"/academics"}>{"Kindergarten to Grade 12"}</Link>
          <Link href={"/news-and-events"}>
            {"Learning beyond the classroom"}
          </Link>
          <Link href={"/campuses"}>{"Two campuses in Taguig"}</Link>
        </div>
      </div>
      <section className={"home-quick"}>
        <div className={"shell"}>
          <h2>{"For families"}</h2>
          <div>
            <Link className={"quick-link"} href={"/admissions"}>
              {"Enrollment information"}
            </Link>
            <Link className={"quick-link"} href={"/academics"}>
              {"Academic programs"}
            </Link>
            <Link className={"quick-link"} href={"/scholarships"}>
              {"Scholarships & aid"}
            </Link>
            <Link className={"quick-link"} href={"/contact-us"}>
              {"Contact the office"}
            </Link>
          </div>
        </div>
      </section>
      <HomeNews />
      <section className={"section b-academics"} id={"academics"}>
        <div className={"shell"}>
          <div className={"b-section-title"}>
            <h2>
              {"Every stage."}
              <br />
              <em>{"New possibilities."}</em>
            </h2>
            <p>
              {"Choose the academic level to explore your child’s next step."}
            </p>
          </div>
          <div className={"b-program-grid"}>
            <article className={"b-program tile-0"}>
              <SchoolPhoto
                src={"/svis/svis-kindergarten-2026.webp"}
                alt={"School activity at SVIS"}
                loading={"lazy"}
                decoding={"async"}
              />
              <div className={"b-program-text"}>
                <span>{"Kindergarten I & II"}</span>
                <h3>{"Kindergarten"}</h3>
                <Link
                  className={"text-button"}
                  href={"/academics#kindergarten"}
                >
                  {"Explore program"}
                </Link>
              </div>
            </article>
            <article className={"b-program tile-1"}>
              <SchoolPhoto
                src={"/svis/svis-elementary-2026.webp"}
                alt={"School activity at SVIS"}
                loading={"lazy"}
                decoding={"async"}
              />
              <div className={"b-program-text"}>
                <span>{"Grades 1–6"}</span>
                <h3>{"Elementary"}</h3>
                <Link className={"text-button"} href={"/academics#elementary"}>
                  {"Explore program"}
                </Link>
              </div>
            </article>
            <article className={"b-program tile-2"}>
              <SchoolPhoto
                src={"/svis/svis-junior-high-2026.webp"}
                alt={"School activity at SVIS"}
                loading={"lazy"}
                decoding={"async"}
              />
              <div className={"b-program-text"}>
                <span>{"Grades 7–10"}</span>
                <h3>{"Junior High School"}</h3>
                <Link className={"text-button"} href={"/academics#junior-high"}>
                  {"Explore program"}
                </Link>
              </div>
            </article>
            <article className={"b-program tile-3"}>
              <SchoolPhoto
                src={"/svis/svis-senior-high-2026.webp"}
                alt={"School activity at SVIS"}
                loading={"lazy"}
                decoding={"async"}
              />
              <div className={"b-program-text"}>
                <span>{"Grades 11–12"}</span>
                <h3>{"Senior High School"}</h3>
                <Link className={"text-button"} href={"/academics#senior-high"}>
                  {"Explore program"}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className={"b-story"} id={"school-life"}>
        <div className={"shell"}>
          <div className={"b-story-head"}>
            <p className={"kicker"}>{"SVIS school life"}</p>
            <h2>{"More than a classroom."}</h2>
          </div>
          <div className={"b-story-grid"}>
            <figure className={"story-main"}>
              <SchoolPhoto
                src={"/svis/svis-leadership-event.jpg"}
                alt={"SVIS students at GPSOA leadership training"}
                loading={"lazy"}
                decoding={"async"}
              />
              <figcaption>
                <strong>{"Student leadership"}</strong>
                <a
                  href={
                    "https://www.facebook.com/photo.php?fbid=1691055989471957"
                  }
                  target={"_blank"}
                  rel={"noopener"}
                >
                  {"GPSOA leadership training · November 2026"}
                </a>
              </figcaption>
            </figure>
            <div className={"b-story-side"}>
              <figure>
                <SchoolPhoto
                  src={"/svis/gala.webp"}
                  alt={"Students at Gala Night"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption>{"Gala Night · March 2026"}</figcaption>
              </figure>
              <p>
                {
                  "Celebrating student experiences, cultural activities and moments of growth."
                }
              </p>
              <a
                className={"text-link"}
                href={"https://www.facebook.com/SVISofficial"}
                target={"_blank"}
                rel={"noopener"}
              >
                {"More from SVIS"}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className={"section b-about"} id={"about"}>
        <div className={"shell"}>
          <div className={"b-about-visual"}>
            <span>{"EST."}</span>
            <strong>{"2008"}</strong>
          </div>
          <div>
            <h2>
              {"Grounded in faith."}
              <br />
              {"Based in Taguig."}
            </h2>
            <p>
              {
                "Spring of Virtue Integrated School brings academic development and Christian values together, serving families through its Main and Extension campuses."
              }
            </p>
            <Link className={"text-link"} href={"/campuses"}>
              {"Meet our campuses"}
            </Link>
          </div>
        </div>
      </section>
      <section className={"b-aid section"} id={"scholarships"}>
        <div className={"shell"}>
          <div className={"b-section-title"}>
            <h2>
              {"Make learning"}
              <br />
              {"within reach."}
            </h2>
            <p>
              {
                "Ask our admissions team about available scholarships and assistance."
              }
            </p>
            <Link className={"text-link"} href={"/scholarships"}>
              {"View financial assistance"}
            </Link>
          </div>
          <div className={"aid-list"}>
            <article>
              <h3>{"ESC"}</h3>
              <p>
                {
                  "Educational Service Contracting for eligible Junior High School students."
                }
              </p>
              <Link
                className={"text-button"}
                href={"/admissions?level=Scholarship%20inquiry"}
              >
                {"Ask about eligibility"}
              </Link>
            </article>
            <article>
              <h3>{"SHS Voucher"}</h3>
              <p>
                {
                  "Government voucher assistance for eligible Senior High School students."
                }
              </p>
              <Link
                className={"text-button"}
                href={"/admissions?level=Scholarship%20inquiry"}
              >
                {"Ask about eligibility"}
              </Link>
            </article>
            <article>
              <h3>{"TLC Scholarship"}</h3>
              <p>
                {
                  "Inquire about available educational support and requirements."
                }
              </p>
              <Link
                className={"text-button"}
                href={"/admissions?level=Scholarship%20inquiry"}
              >
                {"Ask about eligibility"}
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className={"campus-section"} id={"campuses"}>
        <div className={"shell campus-inner"}>
          <figure>
            <SchoolPhoto
              src={"/svis/hero2.webp"}
              alt={"SVIS school building"}
              loading={"lazy"}
              decoding={"async"}
            />
            <figcaption>{"SVIS Main Campus"}</figcaption>
          </figure>
          <div>
            <p className={"kicker"}>{"Visit our school"}</p>
            <h2>{"Main & Extension campuses"}</h2>
            <p>
              {
                "Our school serves families in Pinagsama, Taguig City. School transactions are handled at the Main Campus."
              }
            </p>
            <div className={"campus-address"}>
              <strong>{"Main Campus"}</strong>
              <p>
                {campusAddress}
              </p>
              <a
                className={"text-link"}
                href={
                  "https://www.google.com/maps/search/?api=1&query=Spring+of+Virtue+Integrated+School+Pinagsama+Taguig"
                }
                target={"_blank"}
                rel={"noopener"}
              >
                {"View on map"}
              </a>
            </div>
            <div className={"campus-address"}>
              <strong>{"Extension Campus"}</strong>
              <p>{extensionCampusAddress}</p>
              <p>{extensionCampusGrades}</p>
              <a className="text-link" href={extensionCampusMap} target="_blank" rel="noopener noreferrer">
                View on map
              </a>
            </div>
            <Link className={"text-link"} href={"/campuses"}>
              {"Explore both campuses"}
            </Link>
          </div>
        </div>
      </section>
      <section className={"admit-end"} id={"admissions"}>
        <div className={"shell"}>
          <div>
            <p className={"kicker"}>{"School Year 2027–2028"}</p>
            <h2>{"Plan your child’s next school year."}</h2>
            <p>
              {
                "Ask about requirements, campus availability and scholarship opportunities."
              }
            </p>
          </div>
          <Link className={"button"} href={"/admissions"}>
            {"Inquire about admissions"}
          </Link>
        </div>
      </section>
    </>
  );
}
