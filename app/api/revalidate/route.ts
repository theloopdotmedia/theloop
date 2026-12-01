import { revalidateTag } from "next/cache";

import { CONTENTFUL_TAG } from "@/lib/contentful";

/**
 * Contentful webhook target. On publish or unpublish, expires every cached
 * Contentful read so the change is live on the next visit, no redeploy.
 * The webhook sends the shared secret in an `x-revalidate-secret` header.
 */
export async function POST(request: Request) {
  const secret = process.env.CONTENTFUL_REVALIDATE_SECRET;

  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ revalidated: false }, { status: 401 });
  }

  revalidateTag(CONTENTFUL_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}
