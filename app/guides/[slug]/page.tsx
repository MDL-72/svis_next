import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata, SCHOOL_NAME, SITE_URL } from "@/lib/seo";
import { getGuide, guides } from "@/lib/content/guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  return pageMetadata({
    title: `${guide.title} | SVIS`,
    description: guide.summary,
    path: `/guides/${guide.slug}`,
    article: true,
  });
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const reviewed = new Date(guide.reviewed).toLocaleDateString("en-PH", {
    dateStyle: "long",
    timeZone: "UTC",
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.summary,
    datePublished: guide.reviewed,
    dateModified: guide.reviewed,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    author: { "@type": "Organization", name: SCHOOL_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#school` },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="article-head">
        <div className="breadcrumb shell">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/guides">Guides</Link>
        </div>
        <div className="shell">
          <p className="kicker">
            {guide.topic} · Reviewed <time dateTime={guide.reviewed}>{reviewed}</time>
          </p>
          <h1 className="guide-title">{guide.title}</h1>
          <p>{guide.summary}</p>
        </div>
      </section>
      <section className="article-body">
        <div className="shell article-inner">
          <div className="article-text guide-text">
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.table && (
                  <div className="guide-table" tabIndex={0} role="region" aria-label={section.heading}>
                    <table>
                      <thead>
                        <tr>
                          {section.table.head.map((cell, i) => (
                            <th scope="col" key={i}>{cell}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, i) =>
                              i === 0 ? (
                                <th scope="row" key={i}>{cell}</th>
                              ) : (
                                <td key={i}>{cell}</td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
                {section.list && (
                  <ul className="check-list">
                    {section.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </section>
            ))}
            <section>
              <h2>Sources</h2>
              <ul className="guide-sources">
                {guide.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>
                  </li>
                ))}
              </ul>
              <p>
                This is general information for families, not an official DepEd
                notice. Rules and amounts can change, so confirm them with the
                school office before you decide.
              </p>
            </section>
            <Link className="button" href={guide.next.href}>{guide.next.label}</Link>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="shell">
          <h2 className="related-title">More guides.</h2>
          <div className="news-grid">
            {guides.filter((item) => item.slug !== guide.slug).map((item) => (
              <article className="news-card" key={item.slug}>
                <div>
                  <p className="news-meta">{item.topic}</p>
                  <h3><Link href={`/guides/${item.slug}`}>{item.title}</Link></h3>
                  <p>{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
