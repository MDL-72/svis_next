import type { Metadata } from "next";
import { SITE_URL, SCHOOL_NAME, DEFAULT_IMAGE } from "@/lib/seo";
import SiteLayout from "@/components/layout/site-layout";
import { adsenseOwnershipMetadata } from "@/lib/adsense";
import "./globals.css";
import "./editorial.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Spring of Virtue Integrated School | Private School in Taguig",
    template: "%s | SVIS",
  },
  description:
    "God-centered private school in Pinagsama, Taguig City, offering Kindergarten to Grade 12.",
  icons: { icon: "/svis/logo.png" },
  ...adsenseOwnershipMetadata(process.env.VERCEL_ENV),
  ...(process.env.VERCEL_ENV === "preview"
    ? { robots: { index: false, follow: false } }
    : {}),
  openGraph: {
    type: "website",
    siteName: SCHOOL_NAME,
    title: SCHOOL_NAME,
    description: "God-centered education from Kindergarten to Grade 12 in Taguig City.",
    images: [DEFAULT_IMAGE],
    locale: "en_PH",
  },
};

const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  "@id": `${SITE_URL}/#school`,
  alternateName: "SVIS",
  name: "Spring of Virtue Integrated School, Inc.",
  url: `${SITE_URL}/`,
  logo: "https://www.springofvirtue.com/svis/logo.png",
  image: "https://www.springofvirtue.com/svis/culture.webp",
  sameAs: ["https://www.facebook.com/SVISofficial"],
  location: [
    { "@type": "Place", name: "Main Campus", address: { "@type": "PostalAddress", streetAddress: "Blk 25 Lot 1 Phase 2 Pinagsama Village, Western Bicutan", addressLocality: "Taguig City", addressCountry: "PH" } },
    { "@type": "Place", name: "Extension Campus", address: { "@type": "PostalAddress", streetAddress: "Blk 33 Lot 14 Phase 2 Pinagsama Village", addressLocality: "Taguig City", addressCountry: "PH" } },
  ],
  telephone: "+63-917-838-9940",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "admissions",
    telephone: "+63-917-838-9940",
    email: "springofvirtue08@yahoo.com",
  },
  email: "springofvirtue08@yahoo.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Blk 25 Lot 1 Phase 2 Pinagsama Village, Western Bicutan",
    addressLocality: "Taguig City",
    addressCountry: "PH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd).replace(/</g, "\\u003c") }}
        />
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
