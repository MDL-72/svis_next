import Link from "next/link";
import { getPublishedStories } from "@/lib/facebook/sync";

export default async function HomeNews() {
  const stories = await getPublishedStories();
  return (
    <section className="school-updates section" id="updates">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="kicker">From our Facebook page</p>
            <h2>Latest from SVIS</h2>
          </div>
          <Link className="text-link" href="/news-and-events">
            View all news
          </Link>
        </div>
        <div className="update-list">
          {stories.slice(0, 4).map((story) => (
            <article key={story.id}>
              <div className="update-meta">
                <time>{story.date}</time>
                <span>{story.type}</span>
              </div>
              <div>
                <h3>
                  <Link href={`/news-and-events/${story.id}`}>
                    {story.title}
                  </Link>
                </h3>
                <p>{story.summary}</p>
              </div>
              <Link className="text-link" href={`/news-and-events/${story.id}`}>
                Read story
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
