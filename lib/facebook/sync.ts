import "server-only";
import { revalidatePath } from "next/cache";
import type { Story } from "@/lib/content/editorial";
import { stories } from "@/lib/content/editorial";
import { redisCredentials } from "@/lib/facebook/storage-config";
import { filterSnapshotPosts, SNAPSHOT_TTL_SECONDS } from "@/lib/facebook/snapshot-policy";

const SNAPSHOT_KEY = "svis:facebook:published:v1";
const HIDDEN_KEY = "svis:facebook:hidden:v1";
const MAX_POSTS = 50;
type Snapshot = { syncedAt: string; posts: Story[] };

function redisConfigured() {
  return redisCredentials(process.env) !== null;
}
async function redis<T>(command: Array<string | number>): Promise<T> {
  const credentials = redisCredentials(process.env);
  if (!credentials) throw new Error("Facebook snapshot store not configured");
  const { url, token } = credentials;
  const response = await fetch(url, {
    method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(command), cache: "no-store", signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Facebook snapshot store unavailable");
  const json = await response.json();
  if (json.error) throw new Error("Facebook snapshot store error");
  return json.result as T;
}

export function syncConfigured() {
  return redisConfigured() && !!(process.env.FACEBOOK_PAGE_ID && process.env.FACEBOOK_PAGE_ACCESS_TOKEN && process.env.FACEBOOK_GRAPH_VERSION);
}

type Post = { id?: unknown; message?: unknown; permalink_url?: unknown; created_time?: unknown };
function postToStory(post: Post, pageId: string): Story | null {
  if (typeof post.id !== "string" || !post.id.startsWith(pageId + "_") || !/^\d+_\d+$/.test(post.id)) return null;
  if (typeof post.message !== "string" || typeof post.permalink_url !== "string" || typeof post.created_time !== "string") return null;
  const message = post.message.trim();
  if (!message) return null; // Image-only posts require editorial review; do not copy media.
  let link: URL;
  try { link = new URL(post.permalink_url); } catch { return null; }
  if (link.protocol !== "https:" || !["www.facebook.com", "facebook.com", "m.facebook.com"].includes(link.hostname)) return null;
  const date = new Date(post.created_time);
  if (!Number.isFinite(date.getTime())) return null;
  const title = message.split(/\r?\n/).find(line => line.trim())!.trim();
  return {
    id: "fb-" + post.id,
    date: new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Manila" }).format(date),
    title: title.length > 100 ? title.slice(0, 97) + "…" : title,
    type: "School update", category: "Announcements",
    summary: message.length > 240 ? message.slice(0, 237) + "…" : message,
    href: link.href, img: null,
    detail: message.slice(0, 10000),
  };
}

export async function refreshFacebookPosts() {
  if (!syncConfigured()) throw new Error("Facebook synchronization not configured");
  const pageId = process.env.FACEBOOK_PAGE_ID!;
  const version = process.env.FACEBOOK_GRAPH_VERSION!;
  if (!/^\d+$/.test(pageId) || !/^v\d+\.\d+$/.test(version)) throw new Error("Invalid Facebook configuration");
  const url = new URL(`https://graph.facebook.com/${version}/${pageId}/published_posts`);
  url.searchParams.set("fields", "id,message,created_time,permalink_url");
  url.searchParams.set("limit", String(MAX_POSTS));
  const response = await fetch(url, {
    headers: { Authorization: "Bearer " + process.env.FACEBOOK_PAGE_ACCESS_TOKEN },
    cache: "no-store", signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Facebook Graph API request failed");
  const json = await response.json();
  if (!Array.isArray(json.data) || json.error) throw new Error("Unexpected Facebook response");
  const posts = [...new Map<string, Story>(json.data.map((p: Post) => postToStory(p, pageId)).filter((p: Story | null): p is Story => !!p).map((p: Story) => [p.id, p])).values()];
  // Excluded records should not remain in the next persisted snapshot.
  const hiddenIds = await redis<string[]>(["SMEMBERS", HIDDEN_KEY]);
  const retained = filterSnapshotPosts(posts, hiddenIds);
  const snapshot: Snapshot = { syncedAt: new Date().toISOString(), posts: retained };
  await redis(["SET", SNAPSHOT_KEY, JSON.stringify(snapshot), "EX", SNAPSHOT_TTL_SECONDS]);
  revalidatePath("/");
  revalidatePath("/news-and-events");
  revalidatePath("/news-and-events/[id]", "page");
  revalidatePath("/sitemap.xml");
  return retained.length;
}

export async function getPublishedStories(): Promise<Story[]> {
  if (process.env.FACEBOOK_SYNC_ENABLED !== "true" || !redisConfigured()) return stories;
  try {
    const [raw, hidden] = await Promise.all([redis<string | null>(["GET", SNAPSHOT_KEY]), redis<string[]>(["SMEMBERS", HIDDEN_KEY])]);
    if (!raw) return stories;
    const snapshot = JSON.parse(raw) as Snapshot;
    const hiddenIds = new Set(hidden);
    const curatedLinks = new Set(stories.map(s => s.href));
    return [...snapshot.posts.filter(s => !hiddenIds.has(s.id) && !curatedLinks.has(s.href)), ...stories.filter(s => !hiddenIds.has(s.id))];
  } catch {
    console.error("Failed to read Facebook news snapshot");
    return stories;
  }
}
