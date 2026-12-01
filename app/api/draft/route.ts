import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Contentful's "Open preview" link lands here:
 * /api/draft?secret=…&path=/work/{entry.fields.slug}
 * Turns on Draft Mode, so pages read unpublished content, then opens the path.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = process.env.CONTENTFUL_PREVIEW_SECRET;
  const path = searchParams.get("path") ?? "/";

  if (!secret || searchParams.get("secret") !== secret) {
    return new Response("Invalid preview secret", { status: 401 });
  }
  // Same-site paths only, so the route can't be used as an open redirect.
  if (!path.startsWith("/") || path.startsWith("//")) {
    return new Response("Invalid path", { status: 400 });
  }

  (await draftMode()).enable();
  redirect(path);
}
