import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { contactEmail, campusAddress } from "@/lib/content/editorial";

export const metadata = pageMetadata({
  title: "Data Deletion Instructions | SVIS",
  description: "Request the removal or deletion of information held by the SVIS website and its Facebook Page integration.",
  path: "/data-deletion",
  image: "/svis/culture.webp",
});

export default function DataDeletion() {
  return (
    <>
      <section className="subhero">
        <div className="breadcrumb shell"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Data deletion</span></div>
        <div className="shell subhero-grid no-photo">
          <div>
            <p className="kicker">Website privacy</p>
            <h1>Data deletion instructions</h1>
            <p className="subhero-desc">Request removal of your information from the SVIS website or its Facebook integration.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <article className="shell privacy-content">
          <section>
            <h2>How to make a request</h2>
            <p>Email the SVIS school office at <a href={`mailto:${contactEmail}?subject=Website%20privacy%20and%20data%20deletion%20request`}>{contactEmail}</a>, using the subject “Website privacy and data deletion request.” You may also contact the school at <a href="tel:+63288961384">(02) 8896 1384</a> or visit the Main Campus at {campusAddress}.</p>
            <p>Include only the details necessary to identify the information:</p>
            <ul>
              <li>Whether you are requesting removal, deletion, or a correction.</li>
              <li>The relevant website page or Facebook post link, if known.</li>
              <li>A way for the school to contact you and, where relevant, your relationship to the person whose data is involved.</li>
            </ul>
            <p>If the request concerns a child, a parent or guardian may contact us on their behalf. Do not send passwords, government ID images or confidential student records in the initial email. The school may contact you securely to verify your request.</p>
          </section>
          <section>
            <h2>What happens next</h2>
            <p>SVIS will assess the request, confirm the relevant records and remove or delete information held by the website integration where appropriate, subject to applicable legal obligations. Where a Facebook post has been removed from the website, it may be excluded from future automatic imports. SVIS will communicate the outcome and, where applicable, explain any necessary retention or remaining steps.</p>
            <p>Removing a website copy does not automatically delete the original Facebook post, personal messages stored by Meta or copies held by other third parties. Requests affecting the school’s original Facebook posts or messages should be raised with the school office. Meta also provides its own account and privacy controls.</p>
          </section>
          <section>
            <h2>For authorized Facebook Page administrators</h2>
            <p>If you have authorized the SVIS Website Sync app, contact the school office to withdraw that authorization and request deletion of the integration data associated with the connection. You can also review or remove the app through Facebook’s business integration settings. SVIS will assess the stored records and revoke or remove integration credentials as appropriate.</p>
            <p>For more information about how we process data and your rights, read our <Link href="/privacy-policy">website privacy policy</Link>.</p>
          </section>
        </article>
      </section>
    </>
  );
}
