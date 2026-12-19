import type { Metadata } from "next";
import Link from "next/link";
import { campusAddress, extensionCampusAddress, extensionCampusGrades, extensionCampusMap } from "@/lib/content/editorial";
import { ContactInquiry } from "@/components/editorial/inquiry";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the SVIS school office.",
  alternates: { canonical: "/contact-us" },
  openGraph: { type: "website", title: "Contact Us", description: "Get in touch with the SVIS school office.", url: "/contact-us", siteName: "Spring of Virtue Integrated School", images: ["/svis/culture.webp"] },
};

export default function Page() {
  return (
    <>
      <section className={"subhero navy-hero"}>
        <div className={"breadcrumb shell"}>
          <Link href={"/"}>{"Home"}</Link>
          <span aria-hidden={"true"}>{"/"}</span>
          <span>{"Contact us"}</span>
        </div>
        <div className={"shell subhero-grid no-photo"}>
          <div>
            <p className={"kicker"}>{"Contact us"}</p>
            <h1>
              {"Let’s start a"}
              <br />
              <em>{"conversation."}</em>
            </h1>
            <p className={"subhero-desc"}>
              {
                "For enrollment, school transactions, campus visits and general inquiries, contact the school office."
              }
            </p>
          </div>
        </div>
      </section>
      <section className={"section"}>
        <div className={"shell contact-grid"}>
          <div>
            <h2>{"School office"}</h2>
            <div className={"contact-list"}>
              <article>
                <h3>{"Main Campus"}</h3>
                <p>Official school transactions</p>
                <p>
                  {campusAddress}
                </p>
                <a
                  className={"text-link"}
                  href={
                    "https://www.google.com/maps/search/?api=1&query=Spring+of+Virtue+Integrated+School+Pinagsama+Taguig"
                  }
                  target={"_blank"}
                  rel={"noopener"}
                >
                  {"Open in Google Maps"}
                </a>
              </article>
              <article>
                <h3>Extension Campus</h3>
                <p>{extensionCampusAddress}</p>
                <p>{extensionCampusGrades}</p>
                <a className="text-link" href={extensionCampusMap} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
              </article>
              <article>
                <h3>{"Call us"}</h3>
                <a href={"tel:+639178389940"}>{"0917 838 9940"}</a>
                <a href={"tel:+63288961384"}>{"(02) 8896 1384"}</a>
              </article>
              <article>
                <h3>{"Email"}</h3>
                <a href={"mailto:springofvirtue08@yahoo.com"}>
                  {"springofvirtue08@yahoo.com"}
                </a>
              </article>
              <article>
                <h3>{"Social media"}</h3>
                <a
                  className={"text-link"}
                  href={"https://www.facebook.com/SVISofficial"}
                  target={"_blank"}
                  rel={"noopener"}
                >
                  {"Official SVIS Facebook page"}
                </a>
              </article>
            </div>
          </div>
          <div className={"inquiry-panel"}>
            <p className={"kicker"}>{"Send an inquiry"}</p>
            <h3>{"How can we help?"}</h3>
            <p>{"Start a conversation with the school on Messenger."}</p>
            <ContactInquiry />
            <p className={"source-note"}>
              {
                "Messages are sent only when you choose to send them in Messenger. Please do not include sensitive student information."
              }
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
