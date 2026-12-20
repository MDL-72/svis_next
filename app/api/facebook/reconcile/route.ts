import { safeEqual } from "@/lib/facebook/validation";
import { refreshFacebookPosts, syncConfigured } from "@/lib/facebook/sync";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !safeEqual(request.headers.get("authorization") ?? "", "Bearer " + secret)) {
    return new Response("Forbidden", { status: 403 });
  }
  if (!syncConfigured()) return new Response("Not configured", { status: 503 });
  try {
    return Response.json({ synchronized: await refreshFacebookPosts() });
  } catch {
    console.error("Facebook reconciliation failed");
    return new Response("Retry later", { status: 503 });
  }
}
