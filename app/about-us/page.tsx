import SchoolPhoto from "@/components/editorial/school-photo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About SVIS",
  description: "Discover our history, mission, vision, faculty and facilities.",
  alternates: { canonical: "/about-us" },
  openGraph: { type: "website", title: "About SVIS", description: "Discover our history, mission, vision, faculty and facilities.", url: "/about-us", siteName: "Spring of Virtue Integrated School", images: ["/svis/culture.webp"] },
};

export default function Page() {
  return (
    <>
      <section className={"subhero "}>
        <div className={"breadcrumb shell"}>
          <Link href={"/"}>{"Home"}</Link>
          <span aria-hidden={"true"}>{"/"}</span>
          <span>{"About SVIS"}</span>
        </div>
        <div className={"shell subhero-grid "}>
          <div>
            <p className={"kicker"}>{"About SVIS"}</p>
            <h1>
              {"Grounded in faith."}
              <br />
              <em>{"Growing since 2008."}</em>
            </h1>
            <p className={"subhero-desc"}>
              {
                "A school community in Pinagsama, Taguig, where learning and values formation go hand in hand."
              }
            </p>
          </div>
          <figure>
            <SchoolPhoto
              src={"/svis/team.webp"}
              alt={"SVIS faculty and school community"}
              loading={"lazy"}
              decoding={"async"}
            />
          </figure>
        </div>
      </section>
      <section className={"section"}>
        <div className={"shell editorial-split"}>
          <div>
            <p className={"kicker"}>{"Our story"}</p>
            <h2>{"From a learning center to an integrated school."}</h2>
          </div>
          <div className={"long-copy"}>
            <p>
              {
                "Spring of Virtue started in 2008 as a learning center. Founded by parents and educators, the school developed around the idea that children should learn not only academic knowledge but also how to practice virtues in everyday life."
              }
            </p>
            <p>
              {
                "In 2012, the school adopted the name Spring of Virtue Integrated School. Today, the school serves families in Taguig with education from early childhood through high school."
              }
            </p>
          </div>
        </div>
      </section>
      <section className={"mission-panel"}>
        <div className={"shell mission-grid"}>
          <article>
            <p className={"kicker"}>{"Our mission"}</p>
            <h2>{"Develop the whole learner."}</h2>
            <p>
              {
                "Provide learner-focused, God-centered education that supports intellectual, emotional, social and spiritual growth, environmental awareness and responsible citizenship."
              }
            </p>
          </article>
          <article>
            <p className={"kicker"}>{"Our vision"}</p>
            <h2>{"Prepare the next generation."}</h2>
            <p>
              {
                "Build a strong curriculum centered on values and spiritual formation, preparing students to become responsible citizens and participate in a changing world."
              }
            </p>
          </article>
        </div>
      </section>
      <section className={"section"}>
        <div className={"shell"}>
          <div className={"b-section-title"}>
            <h2>
              {"Spaces for"}
              <br />
              <em>{"discovery."}</em>
            </h2>
            <p>
              {
                "Learning extends to school facilities, the people who teach and the experiences students share."
              }
            </p>
          </div>
          <div className={"facility-grid"}>
            <figure>
              <SchoolPhoto
                src={"/svis/computerlab.webp"}
                alt={"Computer laboratory at SVIS"}
                loading={"lazy"}
                decoding={"async"}
              />
              <figcaption>{"Computer laboratory"}</figcaption>
            </figure>
            <figure>
              <SchoolPhoto
                src={"/svis/library.webp"}
                alt={"Library at SVIS"}
                loading={"lazy"}
                decoding={"async"}
              />
              <figcaption>{"School library"}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className={"page-callout"}>
        <div className={"shell"}>
          <div>
            <h2>{"Come and meet us."}</h2>
            <p>
              {"Get to know the school community and plan your campus visit."}
            </p>
          </div>
          <Link className={"button"} href={"/campuses"}>
            {"Explore our campuses"}
          </Link>
        </div>
      </section>
    </>
  );
}
