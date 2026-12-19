import SchoolPhoto from "@/components/editorial/school-photo";
import Link from "next/link";
import type { Story } from "@/lib/content/editorial";

export default function NewsCard({ story }: { story: Story }) {
  const href = `/news-and-events/${story.id}`;
  return (
    <article className="news-card">
      {story.img && (
        <Link href={href} aria-label={`Read ${story.title}`}>
          <SchoolPhoto
            src={`/svis/${story.img}`}
            alt={story.title}
            loading="lazy"
            decoding="async"
          />
        </Link>
      )}
      <div>
        <p className="news-meta">
          {story.date} · {story.type}
        </p>
        <h3>
          <Link href={href}>{story.title}</Link>
        </h3>
        <p>{story.summary}</p>
        <Link className="text-link" href={href}>
          Read story
        </Link>
      </div>
    </article>
  );
}
