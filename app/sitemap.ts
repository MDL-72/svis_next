import type { MetadataRoute } from "next";
import { stories } from "@/lib/content/editorial";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about-us",
    "/contact-us",
    "/academics",
    "/admissions",
    "/scholarships",
    "/campuses",
    "/news-and-events",
    ...stories.map(({ id }) => `/news-and-events/${id}`),
  ];
  return routes.map((route) => ({
    url: `https://www.springofvirtue.com${route}`,
  }));
}
