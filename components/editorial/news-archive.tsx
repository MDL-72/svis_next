"use client";

import { useState } from "react";
import type { Story } from "@/lib/content/editorial";
import NewsCard from "./news-card";

const categories = [
  "All",
  "Announcements",
  "Student life",
  "Achievements",
  "Events",
  "Community",
];
export default function NewsArchive({ stories }: { stories: Story[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = stories.filter(
    (story) =>
      (category === "All" || story.category === category) &&
      [story.title, story.summary, story.type]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="news-toolbar">
        <div role="group" aria-label="Filter stories" className="news-filters">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <label className="news-search">
          <span className="sr-only">Search stories</span>
          <input
            type="search"
            placeholder="Search stories"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <div className="news-grid">
        {filtered.map((story) => (
          <NewsCard key={story.id} story={story} />
        ))}
      </div>
      {!filtered.length && (
        <p role="status">
          No matching stories. Try another search or category.
        </p>
      )}
    </>
  );
}
