import SchoolPhoto from "@/components/editorial/school-photo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stories } from "@/lib/content/editorial";
import { getPublishedStories } from "@/lib/facebook/sync";
import NewsCard from "@/components/editorial/news-card";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return stories.map(({ id }) => ({ id }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const story = (await getPublishedStories()).find((item) => item.id === id);
  if (!story) return {};
  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: `/news-and-events/${id}` },
    openGraph: { type: "article", title: story.title, description: story.summary, url: `/news-and-events/${id}`, siteName: "Spring of Virtue Integrated School", images: [story.img ? `/svis/${story.img}` : "/svis/culture.webp"] },
  };
}

export default async function StoryPage({ params }: Props) {
  const { id } = await params;
  const stories = await getPublishedStories();
  const story = stories.find((item) => item.id === id);
  if (!story) notFound();
  return (
    <>
      <section className="article-head">
        <div className="breadcrumb shell">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/news-and-events">News &amp; Events</Link>
        </div>
        <div className="shell">
          <Link className="text-link" href="/news-and-events">
            Back to all stories
          </Link>
          <p className="kicker">
            {story.date} · {story.type}
          </p>
          <h1>{story.title}</h1>
          <p>{story.summary}</p>
        </div>
      </section>
      <section className="article-body">
        <div className="shell article-inner">
          {story.img && (
            <figure>
              <SchoolPhoto src={`/svis/${story.img}`} alt={story.title} />
              <figcaption>
                Photograph from the official SVIS Facebook page.
              </figcaption>
            </figure>
          )}
          <div className="article-text">
            <h2>From the SVIS community</h2>
            <p>{story.detail}</p>
            <p>
              Visit the original post for the complete announcement and
              photographs shared by the school.
            </p>
            <a
              className="button"
              href={story.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              View original Facebook post
            </a>
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="shell">
          <h2 className="related-title">More from SVIS.</h2>
          <div className="news-grid">
            {stories
              .filter((item) => item.id !== id)
              .slice(0, 3)
              .map((item) => (
                <NewsCard key={item.id} story={item} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
