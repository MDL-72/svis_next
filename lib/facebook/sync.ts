import "server-only";
import { revalidatePath } from "next/cache";
import type { Story } from "@/lib/content/editorial";
import type { Announcement } from "@/lib/facebook/snapshot-policy";
import { stories } from "@/lib/content/editorial";
import { redisCredentials } from "@/lib/facebook/storage-config";
import { announcementToStory, filterSnapshotPosts, readAnnouncement, selectAnnouncement, SNAPSHOT_TTL_SECONDS } from "@/lib/facebook/snapshot-policy";

const SNAPSHOT_KEY = "svis:facebook:announcements:v2";
const HIDDEN_KEY = "svis:facebook:hidden:v1";
const MAX_POSTS = 50;
type Snapshot = { syncedAt: string; posts: Announcement[] };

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

type Post = { id?: unknown; message?: unknown; created_time?: unknown };
function selectPost(post: Post, pageId: string): Announcement | null {
  if (typeof post.id !== "string") return null;
  return readAnnouncement({ id: "fb-" + post.id, kind: selectAnnouncement(post.message), timestamp: post.created_time }, pageId);
}

export async function refreshFacebookPosts() {
  if (!syncConfigured()) throw new Error("Facebook synchronization not configured");
  const pageId = process.env.FACEBOOK_PAGE_ID!;
  const version = process.env.FACEBOOK_GRAPH_VERSION!;
  if (!/^\d+$/.test(pageId) || !/^v\d+\.\d+$/.test(version)) throw new Error("Invalid Facebook configuration");
  const url = new URL(`https://graph.facebook.com/${version}/${pageId}/published_posts`);
  url.searchParams.set("fields", "id,message,created_time");
  url.searchParams.set("limit", String(MAX_POSTS));
  const response = await fetch(url, {
    headers: { Authorization: "Bearer " + process.env.FACEBOOK_PAGE_ACCESS_TOKEN },
    cache: "no-store", signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Facebook Graph API request failed");
  const json = await response.json();
  if (!Array.isArray(json.data) || json.error) throw new Error("Unexpected Facebook response");
  const posts = [...new Map<string, Announcement>(json.data.map((p: Post) => p && selectPost(p, pageId)).filter((p: Announcement | null): p is Announcement => !!p).map((p: Announcement) => [p.id, p])).values()];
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
  if (process.env.FACEBOOK_ANNOUNCEMENTS_ENABLED !== "true" || !process.env.FACEBOOK_PAGE_ID || !redisConfigured()) return stories;
  try {
    const [raw, hidden] = await Promise.all([redis<string | null>(["GET", SNAPSHOT_KEY]), redis<string[]>(["SMEMBERS", HIDDEN_KEY])]);
    if (!raw) return stories;
    const snapshot = JSON.parse(raw) as Partial<Snapshot>;
    if (!Array.isArray(snapshot.posts)) return stories;
    const posts = snapshot.posts.map(post => readAnnouncement(post, process.env.FACEBOOK_PAGE_ID!))
      .filter((post): post is Announcement => post !== null).map(announcementToStory);
    const hiddenIds = new Set(hidden);
    const curatedLinks = new Set(stories.map(s => s.href));
    return [...posts.filter(s => !hiddenIds.has(s.id) && !curatedLinks.has(s.href)), ...stories.filter(s => !hiddenIds.has(s.id))];
  } catch {
    console.error("Failed to read Facebook news snapshot");
    return stories;
  }
}
