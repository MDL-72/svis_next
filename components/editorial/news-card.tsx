import SchoolPhoto from "@/components/editorial/school-photo";
import Link from "next/link";
import { storyDestination, type Story } from "@/lib/content/editorial";

export default function NewsCard({ story }: { story: Story }) {
  const { href, external } = storyDestination(story);
  const sourceProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <article className="news-card" id={`story-${story.id}`}>
      {story.img && (
        <Link href={href} {...sourceProps} aria-label={`Read ${story.title}`}>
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
          <Link href={href} {...sourceProps}>{story.title}</Link>
        </h3>
        <p>{story.summary}</p>
        <Link className="text-link" href={href} {...sourceProps}>
          {external ? "View official post" : "Read story"}
        </Link>
      </div>
    </article>
  );
}
