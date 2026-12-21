import type { Metadata } from "next";

export const SITE_URL = "https://www.springofvirtue.com";
export const SCHOOL_NAME = "Spring of Virtue Integrated School";
export const DEFAULT_IMAGE = "/svis/culture.webp";

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SCHOOL_NAME,
  alternateName: "SVIS",
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#school` },
  inLanguage: "en-PH",
};

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  article?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  article = false,
}: PageSeo): Metadata {
  const shared = {
    title,
    description,
    url: path,
    siteName: SCHOOL_NAME,
    locale: "en_PH",
    images: [{ url: image }],
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...shared, type: "article" }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
