const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createPageTracker } = require("../lib/analytics.ts");

const id = "G-1234567890";
const pages = { "/": "Home", "/admissions": "Admissions" };
function fixture(origin = "https://www.springofvirtue.com") {
  const scripts = [];
  const browser = {
    location: { origin, href: origin + "/?student=private#private" },
    document: {
      title: "private", referrer: "https://example.org/private",
      createElement: () => ({}), head: { appendChild: el => scripts.push(el) },
    },
  };
  return { browser, scripts };
}

test("no GA before consent or on other origins, invalid IDs and unknown routes", () => {
  for (const [origin, allowed, key, path] of [
    [undefined, false, id, "/"], ["https://preview.vercel.app", true, id, "/"],
    ["https://portal.springofvirtue.com", true, id, "/"], [undefined, true, "invalid", "/"],
    [undefined, true, id, "/guides/private"], [undefined, true, id, "/?student=private"],
  ]) {
    const { browser, scripts } = fixture(origin);
    createPageTracker()(key, allowed, pages, path, browser);
    assert.equal(browser.dataLayer, undefined);
    assert.equal(scripts.length, 0);
  }
});

test("one sanitized event per navigation, including back, with opt-out and re-entry", () => {
  const { browser, scripts } = fixture();
  const track = createPageTracker();
  const visit = (path, allowed = true) => track(id, allowed, pages, path, browser);
  visit("/");
  visit("/");
  visit("/admissions");
  visit("/");
  visit("/", false);
  visit("/admissions", false);
  assert.equal(browser["ga-disable-" + id], true);
  visit("/admissions");
  assert.equal(browser["ga-disable-" + id], false);
  assert.equal(scripts.length, 1);
  const queue = browser.dataLayer.map(cmd => Array.from(cmd));
  assert.equal(queue.find(cmd => cmd[0] === "config")[2].send_page_view, false);
  assert.deepEqual(queue.filter(cmd => cmd[1] === "page_view").map(cmd => cmd[2].page_title),
    ["Home", "Admissions", "Home", "Admissions"]);
  assert.doesNotMatch(JSON.stringify(queue), /private|student/);
});
