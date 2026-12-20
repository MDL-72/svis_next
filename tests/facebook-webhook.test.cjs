const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createHmac } = require("node:crypto");
const { validSignature, relevantEvent } = require("../lib/facebook/validation.ts");

test("validates exact raw body signature and rejects tampering", () => {
  const raw = '{"object":"page"}';
  const signature = "sha256=" + createHmac("sha256", "test-only").update(raw).digest("hex");
  assert.equal(validSignature(raw, signature, "test-only"), true);
  assert.equal(validSignature(raw + " ", signature, "test-only"), false);
  assert.equal(validSignature(raw, null, "test-only"), false);
});
test("only post changes for configured Page trigger refresh", () => {
  const event = (item, verb, id = "123") => ({object:"page",entry:[{id,changes:[{field:"feed",value:{item,verb}}]}]});
  for (const verb of ["add","edited","remove"]) assert.equal(relevantEvent(event("post",verb),"123"),true);
  assert.equal(relevantEvent(event("comment","add"),"123"),false);
  assert.equal(relevantEvent(event("reaction","add"),"123"),false);
  assert.equal(relevantEvent(event("post","add","456"),"123"),false);
  assert.equal(relevantEvent(null,"123"),false);
});

const { redisCredentials } = require("../lib/facebook/storage-config.ts");
test("uses a complete Vercel Marketplace credential pair and never mixes stores", () => {
  assert.deepEqual(redisCredentials({ KV_REST_API_URL: "https://test.invalid", KV_REST_API_TOKEN: "test" }), {url:"https://test.invalid",token:"test"});
  assert.equal(redisCredentials({ UPSTASH_REDIS_REST_URL: "https://test.invalid", KV_REST_API_TOKEN: "test" }), null);
  assert.deepEqual(redisCredentials({ UPSTASH_REDIS_REST_URL: "https://test.invalid", UPSTASH_REDIS_REST_TOKEN: "test" }), {url:"https://test.invalid",token:"test"});
  assert.equal(redisCredentials({}), null);
});

const { filterSnapshotPosts, SNAPSHOT_TTL_SECONDS } = require("../lib/facebook/snapshot-policy.ts");
test("suppressed records are not retained in snapshots, and stale snapshots have a bounded TTL", () => {
  const posts = [{ id: "fb-1_2", detail: "allowed" }, { id: "fb-1_3", detail: "excluded" }];
  assert.deepEqual(filterSnapshotPosts(posts, ["fb-1_3"]), [posts[0]]);
  assert.deepEqual(filterSnapshotPosts(posts, []), posts);
  assert.equal(SNAPSHOT_TTL_SECONDS, 604800);
});

const { selectAnnouncement, readAnnouncement, announcementToStory } = require("../lib/facebook/snapshot-policy.ts");
test("recognizes actionable school headings without tags or a manual allowlist", () => {
  for (const [caption, kind] of [
    ["📣 ENROLLMENT IS NOW OPEN!\nSee the office for details.", "admissions"],
    ["TLC Scholarship Application Deadline\nSee the announcement.", "scholarship"],
    ["ADVISORY: WALANG PASOK\nPlease check the official announcement.", "classes"],
    ["Office Hours\nOur office is open during regular hours.", "office"],
  ]) assert.equal(selectAnnouncement(caption), kind);
});
test("skips celebrations, unrelated posts, bare topics and obvious personal details", () => {
  for (const caption of [
    "Happy birthday! Enrollment opens soon.",
    "School fair\nVisit us during office hours.",
    "Enrollment",
    "Office Advisory\nList of students: Example Name",
    "No classes\nContact: 0917 123 4567",
    "Scholarship Deadline\nCongratulations to the winners",
    "Admissions Update\nContact Ms. Example",
    "",
  ]) assert.equal(selectAnnouncement(caption), null);
});
test("public reads reject old snapshots, other Pages and stale operational notices", () => {
  const now = Date.parse("2026-12-20T09:00:00Z");
  const base = { id: "fb-123_45", timestamp: "2026-12-19T09:00:00Z", kind: "classes" };
  assert.deepEqual(readAnnouncement({...base, detail: "not copied"}, "123", now), base);
  assert.equal(readAnnouncement({...base, kind: undefined}, "123", now), null);
  assert.equal(readAnnouncement({...base, kind: "constructor"}, "123", now), null);
  assert.equal(readAnnouncement(base, "321", now), null);
  assert.equal(readAnnouncement({...base, timestamp: "2026-12-16T09:00:00Z"}, "123", now), null);
  const story = announcementToStory({...base, detail: "not copied", href: "https://unrelated.invalid"});
  assert.equal(story.href, "https://www.facebook.com/123/posts/45");
  assert.equal(story.img, null);
  assert.equal(story.title, "Class suspension notice");
  assert.doesNotMatch(JSON.stringify(story), /not copied|unrelated/);
});
