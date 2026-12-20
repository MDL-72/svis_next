// Bound how long a stale Facebook snapshot can serve public content.
export const SNAPSHOT_TTL_SECONDS = 7 * 24 * 60 * 60;

export function filterSnapshotPosts<T extends { id: string }>(posts: T[], excluded: string[]): T[] {
  const hiddenIds = new Set(excluded);
  return posts.filter(post => !hiddenIds.has(post.id));
}

const titles = {
  admissions: "Admissions update",
  scholarship: "Scholarship deadline",
  classes: "Class suspension notice",
  office: "School office hours",
} as const;

type Kind = keyof typeof titles;
export type Announcement = { id: string; kind: Kind; timestamp: string };

const headings: ReadonlyArray<readonly [Kind, RegExp]> = [
  ["admissions", /^(?:(?:early |pre )?enrollment (?:is (?:now )?open|announcement|schedule|update)|admissions (?:are (?:now )?open|announcement|schedule|update)|pre enrollment (?:announcement|schedule|update))\b/],
  ["scholarship", /^(?:(?:tlc )?scholarship (?:application )?(?:deadline|extension)|deadline (?:for|of) (?:the )?(?:tlc )?scholarship)\b/],
  ["classes", /^(?:class suspension|suspension of classes|no classes|walang pasok)\b/],
  ["office", /^(?:school office hours|office hours|office schedule|office advisory|office closure|office closed)\b/],
];

export function selectAnnouncement(message: unknown): Kind | null {
  if (typeof message !== "string" || !message.trim() || message.length > 5000) return null;
  const normalized = message.normalize("NFKC");
  if (/(?:@|[\w.+-]+@[\w.-]+|\+63\s*\d|\b09(?:[\s-]*\d){9}\b|\b\d{3}[- ]?\d{3}[- ]?\d{3,6}\b|\b(?:happy birthday|celebrants?|congratulations|awardees?|winners?|recognition|honor roll|student (?:name|id|number)|learner reference|list of (?:students|qualifiers|recipients))\b|\b(?:ma['’]?am|sir|cher|mr|mrs|ms|dr)\.?\s+\p{L})/iu.test(normalized)) return null;
  const firstLine = normalized.trim().split(/\r?\n/, 1)[0]
    .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    .replace(/^(?:advisory|announcement|notice)\s+/, "");
  return headings.find(([, pattern]) => pattern.test(firstLine))?.[0] ?? null;
}

export function readAnnouncement(value: unknown, pageId: string, now = Date.now()): Announcement | null {
  if (typeof value !== "object" || value === null) return null;
  const { id, kind, timestamp } = value as Partial<Announcement>;
  if (!/^\d+$/.test(pageId) || typeof id !== "string" || !id.startsWith("fb-" + pageId + "_") || !/^fb-\d+_\d+$/.test(id)) return null;
  if (typeof kind !== "string" || !Object.prototype.hasOwnProperty.call(titles, kind) || typeof timestamp !== "string") return null;
  const time = Date.parse(timestamp);
  const days = kind === "classes" || kind === "office" ? 2 : 14;
  if (!Number.isFinite(time) || time > now + 60000 || now - time > days * 86400000) return null;
  return { id, kind, timestamp };
}

export function announcementToStory(post: Announcement) {
  const [pageId, postId] = post.id.slice(3).split("_");
  return {
    id: post.id,
    date: new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Manila" }).format(new Date(post.timestamp)),
    title: titles[post.kind],
    type: "School update", category: "Announcements",
    summary: "See the official Facebook announcement for the latest details.",
    href: "https://www.facebook.com/" + pageId + "/posts/" + postId,
    img: null,
    detail: "The school published this notice on its official Facebook page.",
  };
}
