const { test } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync } = require("node:fs");
const path = require("node:path");
const { SITE_URL, pageMetadata, websiteJsonLd } = require("../lib/seo.ts");

test("page metadata keeps canonical and sharing URLs aligned", () => {
  const metadata = pageMetadata({
    title: "Admissions | SVIS",
    description: "Planning enrollment in Taguig?",
    path: "/admissions",
    image: "/svis/svis-student-community.jpg",
  });
  assert.deepEqual(metadata.title, { absolute: "Admissions | SVIS" });
  assert.equal(metadata.alternates.canonical, "/admissions");
  assert.equal(metadata.openGraph.url, "/admissions");
  assert.equal(metadata.openGraph.type, "website");
  assert.equal(metadata.twitter.title, metadata.openGraph.title);
  assert.equal(metadata.twitter.description, metadata.openGraph.description);
  assert.equal(metadata.twitter.images[0], metadata.openGraph.images[0].url);
  assert.ok(existsSync(path.join(__dirname, "..", "public", metadata.twitter.images[0])));
  // Do not override production/preview robots rules inherited from the root.
  assert.equal(metadata.robots, undefined);
});

test("article metadata uses the article type and has a default image", () => {
  const metadata = pageMetadata({
    title: "School news | SVIS",
    description: "School news from Taguig.",
    path: "/news-and-events/example",
    article: true,
  });
  assert.equal(metadata.openGraph.type, "article");
  assert.equal(metadata.openGraph.images[0].url, "/svis/culture.webp");
});

test("website identity refers to the canonical school identity", () => {
  assert.equal(websiteJsonLd.url, SITE_URL + "/");
  assert.equal(websiteJsonLd.publisher["@id"], SITE_URL + "/#school");
  assert.equal(websiteJsonLd.alternateName, "SVIS");
});
