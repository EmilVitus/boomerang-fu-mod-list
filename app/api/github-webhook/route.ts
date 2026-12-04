import { createHmac, timingSafeEqual } from "node:crypto";

import { revalidatePath, revalidateTag } from "next/cache";

import { GITHUB_MODS_TAG, trackedRepos } from "@/lib/github-mods";

export async function POST(request: Request) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json({ error: "webhook not configured" }, { status: 503 });
  }

  const body = await request.text();
  const signature = request.headers.get("x-hub-signature-256") ?? "";
  const expected = `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  const valid =
    signature.length === expected.length &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!valid) {
    return Response.json({ error: "invalid signature" }, { status: 401 });
  }

  const event = request.headers.get("x-github-event");
  if (event === "ping") return Response.json({ ok: true });
  if (event !== "release") return Response.json({ ignored: event }, { status: 202 });

  let payload: { repository?: { full_name?: unknown } };
  try {
    payload = JSON.parse(body);
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }

  const repo = typeof payload.repository?.full_name === "string" ? payload.repository.full_name.toLowerCase() : null;
  const tracked = trackedRepos().some((item) => item.toLowerCase() === repo);
  if (!tracked) return Response.json({ ignored: repo }, { status: 202 });

  revalidateTag(GITHUB_MODS_TAG);
  revalidatePath("/");
  return Response.json({ revalidated: repo });
}
