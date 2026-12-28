import type { MetadataRoute } from "next";
import { guides } from "@/lib/content/guides";
import { getPublishedStories } from "@/lib/facebook/sync";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getPublishedStories();
  const routes = [
    "/",
    "/about-us",
    "/contact-us",
    "/academics",
    "/admissions",
    "/scholarships",
    "/campuses",
    "/guides",
    ...guides.map(({ slug }) => `/guides/${slug}`),
    "/news-and-events",
    "/privacy-policy",
    "/data-deletion",
    ...stories.filter(story => !story.sourceOnly).map(({ id }) => `/news-and-events/${id}`),
  ];
  return routes.map((route) => ({
    url: `https://www.springofvirtue.com${route}`,
  }));
}
