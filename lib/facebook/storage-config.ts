// Vercel Marketplace injects KV_REST_API_*; standalone Upstash uses
// UPSTASH_REDIS_REST_*. Never combine credentials from different stores.
export function redisCredentials(env: Record<string, string | undefined>) {
  const pairs = [
    [env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN],
    [env.KV_REST_API_URL, env.KV_REST_API_TOKEN],
  ];
  for (const [url, token] of pairs) {
    if (url && token) return { url, token };
  }
  return null;
}
