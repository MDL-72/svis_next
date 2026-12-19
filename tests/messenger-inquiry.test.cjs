const { test } = require("node:test");
const assert = require("node:assert/strict");
const { buildInquiryMessage, messengerUrl } = require("../lib/content/inquiry.ts");

test("Messenger destination is the fixed official school username", () => {
  assert.equal(messengerUrl, "https://m.me/SVISofficial");
  assert.equal(new URL(messengerUrl).search, "");
});
test("admissions template includes program, campus, year and optional questions", () => {
  const fields = new FormData();
  fields.set("level", "Junior High School");
  fields.set("campus", "Extension Campus");
  fields.set("year", "2027–2028");
  fields.set("message", " What are the requirements? ");
  const draft = buildInquiryMessage("admissions", fields);
  assert.match(draft, /Academic level: Junior High School/);
  assert.match(draft, /Preferred campus: Extension Campus/);
  assert.match(draft, /School year: 2027–2028/);
  assert.match(draft, /Questions: What are the requirements\?/);
});
test("contact template supports topic and optional question", () => {
  const fields = new FormData();
  fields.set("topic", "Scholarships");
  assert.match(buildInquiryMessage("contact", fields), /May I ask for more information\?/);
  fields.set("message", "What is the application process?");
  assert.match(buildInquiryMessage("contact", fields), /Topic: Scholarships\nWhat is the application process\?/);
});
