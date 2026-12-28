const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { ADSENSE_PUBLISHER_ID, adsenseOwnershipMetadata } = require("../lib/adsense.ts");
const { stories, storyDestination } = require("../lib/content/editorial.ts");
const { guides } = require("../lib/content/guides.ts");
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
  const article = stories.find((story) => !story.sourceOnly);
  assert.deepEqual(storyDestination(article), {
    href: "/news-and-events/" + article.id,
    external: false,
  });
  const notice = stories.find((story) => story.sourceOnly);
  assert.deepEqual(storyDestination(notice), { href: notice.href, external: true });
  assert.match(read("app/sitemap.ts"), /filter\(story => !story\.sourceOnly\)/);
  assert.match(read("app/news-and-events/[id]/page.tsx"), /if \(story\.sourceOnly\) redirect/);
});

test("parent guides are substantial, unique and sourced", () => {
  assert.equal(new Set(guides.map((g) => g.slug)).size, guides.length);
  for (const guide of guides) {
    const words = JSON.stringify(guide.sections).split(/\s+/).length;
    assert.ok(words >= 400, `${guide.slug} has only ${words} words`);
    assert.ok(guide.sources.length > 0 && guide.sources.every((s) => s.href.startsWith("https://")));
  }
  assert.match(read("app/sitemap.ts"), /guides\.map/);
});
