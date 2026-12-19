import type { Metadata } from "next";
import SiteLayout from "@/components/layout/site-layout";
import "./globals.css";
import "./editorial.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.springofvirtue.com"),
  title: {
    default: "SVIS - Home",
    template: "%s | Spring of Virtue Integrated School",
  },
  description:
    "We believe that our students should have the best possible education, and we are committed to providing them with the resources they need to succeed.",
  keywords: [
    "SVIS",
    "Spring of Virtue Integrated School",
    "Spring of Virtue",
    "School",
    "Taguig",
  ],
  alternates: {
    canonical: "/",
  },
  ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
  openGraph: {
    type: "website",
    url: "https://www.springofvirtue.com/",
    title: "SVIS",
    description: "Spring of Virtue Integrated School, Inc.",
    images: ["/svis/culture.webp"],
  },
};

const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Spring of Virtue Integrated School, Inc.",
  url: "https://www.springofvirtue.com",
  logo: "https://www.springofvirtue.com/svis/logo.png",
  image: "https://www.springofvirtue.com/svis/culture.webp",
  sameAs: ["https://www.facebook.com/SVISofficial"],
  location: [
    { "@type": "Place", name: "Main Campus", address: { "@type": "PostalAddress", streetAddress: "Blk 25 Lot 1 Phase 2 Pinagsama Village, Western Bicutan", addressLocality: "Taguig City", addressCountry: "PH" } },
    { "@type": "Place", name: "Extension Campus", address: { "@type": "PostalAddress", streetAddress: "Blk 33 Lot 14 Phase 2 Pinagsama Village", addressLocality: "Taguig City", addressCountry: "PH" } },
  ],
  telephone: "+63-2-88961384",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }}
        />
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
