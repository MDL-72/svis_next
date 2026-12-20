import { relevantEvent, safeEqual, validSignature } from "@/lib/facebook/validation";
import { refreshFacebookPosts, syncConfigured } from "@/lib/facebook/sync";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const token = process.env.FACEBOOK_WEBHOOK_VERIFY_TOKEN;
  const challenge = params.get("hub.challenge");
  if (token && params.get("hub.mode") === "subscribe" && challenge !== null &&
      safeEqual(token, params.get("hub.verify_token") ?? "")) {
    return new Response(challenge, { headers: { "Content-Type": "text/plain" } });
  }
  return new Response("Forbidden", { status: 403 });
}

export async function POST(request: Request) {
  const secret = process.env.FACEBOOK_APP_SECRET;
  if (!secret || !syncConfigured()) return new Response("Not configured", { status: 503 });
  const raw = await request.text();
  if (!validSignature(raw, request.headers.get("x-hub-signature-256"), secret)) {
    return new Response("Forbidden", { status: 403 });
  }
  let payload: unknown;
  try { payload = JSON.parse(raw); } catch { return new Response("Invalid JSON", { status: 400 }); }
  if (!relevantEvent(payload, process.env.FACEBOOK_PAGE_ID!)) return new Response("OK");
  try {
    await refreshFacebookPosts();
    return new Response("OK");
  } catch {
    console.error("Facebook webhook refresh failed");
    return new Response("Retry later", { status: 503 });
  }
}
