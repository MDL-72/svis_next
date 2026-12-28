import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { guides } from "@/lib/content/guides";

export const metadata = pageMetadata({
  title: "Guides for Parents: Enrollment, ESC and Senior High | SVIS",
  description:
    "Plain guides for families in Taguig: ESC grant amounts, the new Senior High School curriculum, enrollment documents and Kindergarten readiness.",
  path: "/guides",
});

export default function Page() {
  return (
    <>
      <section className="article-head">
        <div className="breadcrumb shell">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Guides</span>
        </div>
        <div className="shell">
          <p className="kicker">For parents and guardians</p>
          <h1>Guides for parents.</h1>
          <p>
            Clear answers about grants, enrollment papers and choosing the next
            step, with links to the sources behind them.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="shell news-grid guide-grid">
          {guides.map((guide) => (
            <article className="news-card" key={guide.slug}>
              <div>
                <p className="news-meta">{guide.topic}</p>
                <h2 className="guide-card-title">
                  <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                </h2>
                <p>{guide.summary}</p>
                <Link className="text-link" href={`/guides/${guide.slug}`} aria-label={`Read guide: ${guide.title}`}>
                  Read guide
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
