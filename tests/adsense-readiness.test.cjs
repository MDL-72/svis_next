const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { ADSENSE_PUBLISHER_ID, adsenseOwnershipMetadata } = require("../lib/adsense.ts");
const { stories, storyDestination } = require("../lib/content/editorial.ts");
const { announcementToStory } = require("../lib/facebook/snapshot-policy.ts");

const read = (name) => readFileSync(path.join(__dirname, "..", name), "utf8");

test("metadata and ads.txt verify the same publisher; previews are not associated", () => {
  assert.equal(adsenseOwnershipMetadata("production").other["google-adsense-account"], "ca-" + ADSENSE_PUBLISHER_ID);
  assert.deepEqual(adsenseOwnershipMetadata("preview"), {});
  assert.equal(read("public/ads.txt").trim(), `google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0`);
  const layout = read("app/layout.tsx");
  assert.match(layout, /adsenseOwnershipMetadata\(process\.env\.VERCEL_ENV\)/);
  assert.doesNotMatch(layout, /adsbygoogle|googlesyndication/);
});

test("automated school updates link to the official source instead of thin article pages", () => {
  const update = announcementToStory({ id: "fb-123_45", timestamp: "2026-12-21T00:00:00Z", kind: "admissions" });
  assert.deepEqual(storyDestination(update), {
    href: "https://www.facebook.com/123/posts/45",
    external: true,
  });
  assert.equal(update.sourceOnly, true);
  assert.deepEqual(storyDestination(stories[0]), {
    href: "/news-and-events/" + stories[0].id,
    external: false,
  });
  assert.match(read("app/sitemap.ts"), /filter\(story => !story\.sourceOnly\)/);
  assert.match(read("app/news-and-events/[id]/page.tsx"), /if \(story\.sourceOnly\) redirect/);
});
