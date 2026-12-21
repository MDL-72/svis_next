This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Website inquiries through Messenger

The admissions/contact pages use the official SVIS Messenger conversation link, `https://m.me/SVISofficial`. This replaces the retired Meta embedded customer chat widget and does not require an API key or mail service. Visitors can open the conversation directly or copy an optional prepared inquiry, paste it, and send it themselves. No form data is sent to the website server or included in the link. Telephone, email and the official Facebook page remain alternative contact channels.

Before release, verify the link opens the correct school conversation on a logged-in Messenger app or web account. The website cannot verify whether the visitor sends a message or whether the school receives it.

## Facebook Page synchronization (Phase 2, disabled by default)

Meta app: **SVIS Website Sync** (ID 29906699712298750). The app is unpublished;
`pages_read_engagement` and `pages_manage_metadata` have been added for
testing, and `pages_show_list` is already present. Do not request permissions
to publish posts, manage comments, access messages, or administer other Pages.

### Required setup

1. Authorize the official SVIS Page only using an authorized Page administrator.
   Verify the Page ID and that Graph API access to its `published_posts` works.
   Generate and securely store the appropriate Page access token.
2. Set up an Upstash Redis instance and link it to the project. Review the
   provider's plan before provisioning. Vercel Marketplace injects
   `KV_REST_API_URL` and `KV_REST_API_TOKEN`; standalone Upstash may use
   `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Keep the pair
   connected exclusively to production.
3. Configure the server-only variables shown in `.env.example` in Vercel.
   Use secrets for tokens and app secret. Never commit values or send them
   in chat. Leave `FACEBOOK_ANNOUNCEMENTS_ENABLED=false`.
4. Deploy to an accessible SSL endpoint and configure the Meta Page webhook
   callback at `/api/facebook/webhook` using the configured verification token.
   Subscribe the Page and app to the `feed` field.
5. Run the initial sync through the authenticated `/api/facebook/reconcile`
   endpoint (header `Authorization: Bearer <CRON_SECRET>`). Verify the
   selected announcement categories and original links before enabling the feature.
6. After checking the filtered selection set `FACEBOOK_ANNOUNCEMENTS_ENABLED=true`. Redeploy to apply changed
   environment variables. The daily Vercel cron in `vercel.json` invokes the
   reconcile endpoint at 00:00 UTC (08:00 Manila time), as a fallback if a
   webhook is missed. Monitor the Page token expiry; renew before February 18,
   2027, or if Meta revokes access earlier.

### Behavior and limits

- The sync inspects up to 50 recent official Page posts. Only clear admissions, scholarship deadline, class schedule (including suspension and resumption), and office schedule notices qualify automatically. Unclear posts and obvious personal-detail signals are excluded. Exact school contact details already published on the website are exempted from the contact-detail screen; other contacts remain excluded. Class notices appear under a neutral “Class schedule update” label, with the official Facebook post providing the actual status.
- Only category, Page/post ID, and timestamp are stored in the new snapshot. Public pages use fixed labels and link to the original post. Captions and media are not copied. No old unfiltered snapshot is read. The v3 snapshot key also rejects v2 classifications; after deploying this change, the curated archive remains visible until the next authenticated reconciliation or webhook refresh.
- Public class and office notices expire after two days; admissions and scholarship notices after fourteen days.
- Updates and removals are reflected when the next full snapshot succeeds;
  previously curated local stories are preserved.
- Failed syncs preserve the last successful persistent snapshot. If the
  store is inaccessible, the site falls back to the curated archive.
- No duplicate record IDs; exact original-link matches against curated
  stories are excluded. Alternate Facebook URL aliases may still duplicate
  a curated story.
- To hide an imported story, add its `fb-<page-id>_<post-id>` to Redis set
  `svis:facebook:hidden:v1`. Remove it from that set to restore it.
  This is an operator-only control for now, not an admin UI.
- Webhook and reconcile authentication are required. The app does not log
  Graph credentials or payloads. Never enable the public feed before a school
  content/consent review, particularly for posts about students.

Run `node --experimental-strip-types --test tests/facebook-webhook.test.cjs`
for the webhook signature and event filtering tests.

### Privacy notice and deletion requests

Before activating the public Facebook feed, obtain the school's approval of
the website privacy notice at `/privacy-policy`, deletion instructions at
`/data-deletion`, and the filtered publication policy (particularly for posts about children).
Confirm the school's designated privacy contact, lawful bases, retention of
communications and service logs, and service-provider arrangements. The
published school office contact is the proposed privacy intake channel until
the school confirms a dedicated contact. A general school privacy notice is
outside these website-specific pages.

Set the Meta app's Privacy Policy URL to
`https://www.springofvirtue.com/privacy-policy` and the Data Deletion
Instructions URL to `https://www.springofvirtue.com/data-deletion` only after
approval and public deployment.

For a verified removal request concerning a synced post, identify the
specific `fb-<page-id>_<post-id>` from its website link, add it to the
existing Redis suppression set, then invoke the authenticated reconciliation
job and confirm the relevant post is no longer in the new snapshot, sitemap
or website. Never put private information or credentials in logs or tickets.
Keep only the identifier needed to prevent re-import; review the suppression
set as appropriate. A suppressed entry is excluded from subsequent snapshots,
and snapshots expire seven days after the most recent successful sync.
If a full app disconnection/deletion is authorized, unsubscribe the app from
the Page, revoke the relevant credentials, disable sync and remove the
integration's snapshot and other data as appropriate. Do not delete unrelated
school records or the original Facebook post without separate authorization.
