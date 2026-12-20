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
