import SchoolPhoto from "@/components/editorial/school-photo";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedStories } from "@/lib/facebook/sync";
import NewsArchive from "@/components/editorial/news-archive";

export const metadata: Metadata = {
  title: "News & Events",
  description: "School updates, achievements and events from SVIS.",
  alternates: { canonical: "/news-and-events" },
  openGraph: { type: "website", title: "News & Events", description: "School updates, achievements and events from SVIS.", url: "/news-and-events", siteName: "Spring of Virtue Integrated School", images: ["/svis/culture.webp"] },
};

export default async function Page() {
  const stories = await getPublishedStories();
  return (
    <>
      <section className={"subhero navy-hero"}>
        <div className={"breadcrumb shell"}>
          <Link href={"/"}>{"Home"}</Link>
          <span aria-hidden={"true"}>{"/"}</span>
          <span>{"News & Events"}</span>
        </div>
        <div className={"shell subhero-grid "}>
          <div>
            <p className={"kicker"}>{"News & Events"}</p>
            <h1>
              {"Life at SVIS."}
              <br />
              <em>{"In stories."}</em>
            </h1>
            <p className={"subhero-desc"}>
              {
                "School updates, celebrations, achievements and moments from the classroom and beyond."
              }
            </p>
          </div>
          <figure>
            <SchoolPhoto
              src={"/svis/culture.webp"}
              alt={"SVIS Buwan ng Wika celebration"}
              loading={"lazy"}
              decoding={"async"}
            />
          </figure>
        </div>
      </section>
      <section className={"section"}>
        <div className={"shell"}>
          <NewsArchive stories={stories} />
          <div className={"news-more"}>
            <a
              className={"button"}
              href={"https://www.facebook.com/SVISofficial"}
              target={"_blank"}
              rel={"noopener"}
            >
              {"Follow SVIS on Facebook"}
            </a>
            <p>
              {"Selected updates from the school’s official Facebook page."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
