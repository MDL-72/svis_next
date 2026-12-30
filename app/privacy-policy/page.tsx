import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { campusAddress, contactEmail, facebookUrl } from "@/lib/content/editorial";

export const metadata = pageMetadata({
  title: "Website Privacy Policy | SVIS",
  description: "How Spring of Virtue Integrated School handles information on its website and through its Facebook Page integration.",
  path: "/privacy-policy",
  image: "/svis/culture.webp",
});

export default function PrivacyPolicy() {
  return (
    <>
      <section className="subhero">
        <div className="breadcrumb shell"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Privacy policy</span></div>
        <div className="shell subhero-grid no-photo">
          <div>
            <p className="kicker">Website privacy</p>
            <h1>Privacy policy</h1>
            <p className="subhero-desc">How SVIS handles information when you visit our website, make an inquiry or view school updates.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <article className="shell privacy-content">
          <section>
            <h2>Who we are</h2>
            <p>Spring of Virtue Integrated School, Inc. (SVIS) operates springofvirtue.com and is responsible for the personal information it processes through this website and the SVIS Website Sync application. This notice concerns the public website and its Facebook integration, not the separate processing of enrollment, academic, health, financial or employment records.</p>
          </section>
          <section>
            <h2>Information we handle and why</h2>
            <ul>
              <li><strong>Website visits.</strong> Hosting and security services may process IP addresses, browser or device information, requested pages, timestamps and technical logs to deliver the website, diagnose faults and protect it from abuse.</li>
              <li><strong>Inquiries.</strong> The optional inquiry tool prepares a message in your browser. It does not submit the form to the website server. You choose whether to copy the draft and send it through Messenger. When you contact SVIS by Messenger, email or telephone, the school receives the information you provide so it can respond and assist you.</li>
              <li><strong>School announcements.</strong> SVIS Website Sync reads the school’s <a href={facebookUrl} target="_blank" rel="noopener noreferrer">official Facebook Page</a> using authorized Page access. The integration processes public post IDs, text, dates and links to keep the website’s news and announcements current. It does not automatically copy post images, private messages, follower profiles, comments or reactions, and does not publish to Facebook on your behalf.</li>
              <li><strong>Page administrator access.</strong> An authorized school administrator connects the Page to the app. The integration uses Page authorization credentials, which are stored on the server and are not available to ordinary website visitors. Website visitors do not need to sign in with Facebook.</li>
            </ul>
            <p>These activities support providing school information, handling inquiries and maintaining a secure and functioning website. SVIS must use an appropriate lawful basis under the Philippine Data Privacy Act of 2012 for each processing activity, including consent where required and a legitimate interest only where applicable and appropriately balanced. The website does not make automated admissions decisions or create visitor profiles from Facebook data.</p>
          </section>
          <section>
            <h2>School community and children</h2>
            <p>School announcements may refer to members of our community, including students. Public availability on Facebook does not by itself authorize every further use. SVIS must ensure that content it makes available through the website has an appropriate basis and any required permissions. Please do not use the public inquiry tool to provide grades, medical information, student identification documents or other sensitive information. Contact the school office directly for matters involving a child or confidential records.</p>
            <p>Students, parents and guardians can contact the school to request a review or removal of identifiable information from website news content.</p>
          </section>
          <section>
            <h2>Service providers and outside links</h2>
            <p>SVIS uses Vercel for website hosting and Upstash Redis for the Facebook post snapshot. These services may process information on our behalf, including in locations outside the Philippines. SVIS remains responsible for protecting personal information under its control and for reviewing appropriate safeguards.</p>
            <p>When you follow a link to Facebook, Messenger, Google Maps or another external website, that service handles your information according to its own terms and privacy practices. See <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Meta’s Privacy Policy</a> for information about Facebook and Messenger. This website does not require a visitor account or install a Facebook login on its public pages.</p>
          </section>
          <section id="analytics">
            <h2>Optional analytics cookies</h2>
            <p>If you choose Allow, we use Google Analytics to learn which school pages families visit. Google receives a cookie identifier, browser and device information, and the public page address and title. Our page views exclude inquiry answers, URL query strings and fragments. We turn off advertising personalization and Google signals for this tag.</p>
            <p>You can decline and still use the whole site. We remember your choice in this browser. To stop future tracking, uncheck “Allow Google Analytics cookies” in the footer. You can also clear cookies and site data in your browser to remove saved identifiers and reset your choice. Learn <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google processes information from partner sites</a>.</p>
          </section>
          <section>
            <h2>Advertising and cookies</h2>
            <p>SVIS has published a public Google AdSense publisher identifier for website ownership verification. The verification metadata and ads.txt file do not themselves load advertising scripts, place advertising cookies or personalize ads. Google AdSense advertisements are not currently served on this website.</p>
            <p>If SVIS introduces advertising in the future, Google and other advertising providers may use cookies or similar technologies to deliver and measure ads. Before enabling ads, SVIS will review the audience of each page, applicable child-privacy requirements, necessary consent choices and the privacy disclosures that apply. Learn more about <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from partner sites</a> and <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google&apos;s advertising preferences</a>.</p>
          </section>
          <section>
            <h2>Retention and security</h2>
            <p>The Facebook integration maintains a replaceable snapshot of up to 50 recent Page posts, not a permanent archive of the Page feed. Successful synchronizations replace the previous snapshot. The snapshot expires after seven days without a successful refresh, so the website falls back to its separately maintained school news rather than displaying indefinitely stale Facebook content. IDs needed to prevent a removed post from being imported again may be retained while that exclusion remains necessary.</p>
            <p>School communications and technical service logs are handled separately and kept only as needed for their purposes, applicable obligations and the relevant retention arrangements. Contact SVIS for information about the retention of a particular record.</p>
            <p>We use HTTPS, server-side secret storage, authenticated synchronization requests and verification of incoming Facebook webhook signatures. No technical safeguard can guarantee absolute security.</p>
          </section>
          <section id="your-rights">
            <h2>Your rights and data deletion</h2>
            <p>Under the Philippine Data Privacy Act, you may have the right to be informed, access your personal data, object to certain processing, correct inaccurate data, request erasure or blocking, obtain data portability where applicable, and seek redress or lodge a complaint.</p>
            <p>To request removal or deletion, including information obtained from Facebook through SVIS Website Sync, follow our <Link href="/data-deletion">data deletion instructions</Link>. We may need to verify your identity or authority before acting, while avoiding unnecessary collection of personal information. Deletion is subject to applicable law and legitimate retention obligations.</p>
            <p>You may also contact the <a href="https://privacy.gov.ph/" target="_blank" rel="noopener noreferrer">National Privacy Commission</a> for information about your rights or filing a complaint.</p>
          </section>
          <section>
            <h2>Contact SVIS</h2>
            <p>For privacy questions and requests, contact the school office and ask for the person responsible for data privacy.</p>
            <address>
              Spring of Virtue Integrated School, Inc.<br />
              {campusAddress}<br />
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a><br />
              <a href="tel:+639178389940">0917 838 9940</a>
            </address>
          </section>
          <section>
            <h2>Changes to this notice</h2>
            <p>SVIS may update this notice as the website, integration or applicable requirements change. The current version is available on this page.</p>
          </section>
        </article>
      </section>
    </>
  );
}
