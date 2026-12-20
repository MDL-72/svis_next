// Bound how long a stale Facebook snapshot can serve public content.
export const SNAPSHOT_TTL_SECONDS = 7 * 24 * 60 * 60;

export function filterSnapshotPosts<T extends { id: string }>(posts: T[], excluded: string[]): T[] {
  const hiddenIds = new Set(excluded);
  return posts.filter(post => !hiddenIds.has(post.id));
}
