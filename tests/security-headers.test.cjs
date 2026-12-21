const { test } = require("node:test");
const assert = require("node:assert/strict");
const config = require("../next.config.js");

test("applies a compatible security-header baseline across all routes", async () => {
  const rules = await config.headers();
  assert.equal(rules.length, 1);
  assert.equal(rules[0].source, "/:path*");
  const headers = Object.fromEntries(rules[0].headers.map(({key, value}) => [key, value]));
  assert.equal(headers["X-Content-Type-Options"], "nosniff");
  assert.equal(headers["X-Frame-Options"], "DENY");
  assert.equal(headers["Referrer-Policy"], "strict-origin-when-cross-origin");
  assert.match(headers["Permissions-Policy"], /camera=\(\).*microphone=\(\).*geolocation=\(\)/);
  assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/);
  assert.match(headers["Content-Security-Policy"], /object-src 'none'/);
  assert.match(headers["Content-Security-Policy"], /base-uri 'self'/);
  assert.equal(config.poweredByHeader, false);
});
test("legacy redirects remain unchanged", async () => {
  assert.deepEqual(await config.redirects(), [
    { source: "/services", destination: "/academics", permanent: true },
    { source: "/projects", destination: "/news-and-events", permanent: true },
  ]);
});
