import { createHmac, timingSafeEqual } from "node:crypto";

export function safeEqual(a: string, b: string) {
  const aa = Buffer.from(a);
  const bb = Buffer.from(b);
  return aa.length === bb.length && timingSafeEqual(aa, bb);
}

export function validSignature(raw: string, signature: string | null, secret: string) {
  if (!signature || !secret) return false;
  return safeEqual(signature, "sha256=" + createHmac("sha256", secret).update(raw).digest("hex"));
}

// Only events for the configured Page and its feed trigger a refresh; the
// authoritative list of Page-published posts is fetched separately.
export function relevantEvent(payload: unknown, pageId: string): boolean {
  if (!payload || typeof payload !== "object" || !pageId) return false;
  const { object, entry } = payload as { object?: unknown; entry?: unknown };
  if (object !== "page" || !Array.isArray(entry)) return false;
  return entry.some((item) => item?.id === pageId && Array.isArray(item.changes) &&
    item.changes.some((change: { field?: unknown; value?: { item?: unknown; verb?: unknown } }) =>
      change?.field === "feed" &&
      ["post", "status", "photo", "video", "share", "link"].includes(String(change.value?.item)) &&
      ["add", "edited", "edit", "remove", "delete", "update", "hide", "unhide"].includes(String(change.value?.verb))));
}
