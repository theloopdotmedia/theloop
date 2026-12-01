import "server-only";

import { draftMode } from "next/headers";

/** Cache tag on every Contentful fetch; the publish webhook revalidates it. */
export const CONTENTFUL_TAG = "contentful";

const {
  CONTENTFUL_SPACE_ID: spaceId,
  CONTENTFUL_ENVIRONMENT: environment = "master",
  CONTENTFUL_ACCESS_TOKEN: deliveryToken,
  CONTENTFUL_PREVIEW_ACCESS_TOKEN: previewToken,
} = process.env;

/**
 * GraphQL returns references as `{ items: [...] }` and unpublished or
 * deleted links as null. Flatten to plain arrays and drop the nulls, so
 * components never see a half-published reference.
 */
function unwrap(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.filter((item) => item !== null).map(unwrap);
  }
  if (value === null || typeof value !== "object") return value;

  const keys = Object.keys(value);
  if (keys.length === 1 && keys[0] === "items" && "items" in value) {
    return unwrap(value.items);
  }
  return Object.fromEntries(
    Object.entries(value).map(([key, entry]) => [key, unwrap(entry)]),
  );
}

interface GraphQLResponse {
  data?: unknown;
  errors?: { message: string }[];
}

/**
 * Runs a GraphQL query against Contentful. In Draft Mode it reads unpublished
 * content and skips the cache; otherwise results are cached until the publish
 * webhook revalidates {@link CONTENTFUL_TAG}. Queries take a `$preview` flag.
 *
 * Pass `preview: false` where there is no request (generateStaticParams).
 */
export async function contentful<T>(
  query: string,
  variables: Record<string, unknown> = {},
  { preview }: { preview?: boolean } = {},
): Promise<T> {
  const isPreview = preview ?? (await draftMode()).isEnabled;
  const token = isPreview ? previewToken : deliveryToken;

  if (!spaceId || !token) {
    throw new Error(
      "Contentful is not configured. Set CONTENTFUL_SPACE_ID, CONTENTFUL_ACCESS_TOKEN and CONTENTFUL_PREVIEW_ACCESS_TOKEN (see .env.example).",
    );
  }

  const response = await fetch(
    `https://graphql.contentful.com/content/v1/spaces/${spaceId}/environments/${environment}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        query,
        variables: { ...variables, preview: isPreview },
      }),
      ...(isPreview
        ? { cache: "no-store" }
        : { cache: "force-cache", next: { tags: [CONTENTFUL_TAG] } }),
    },
  );

  const { data, errors } = (await response.json()) as GraphQLResponse;
  if (!response.ok || errors?.length || !data) {
    const detail = errors?.map((error) => error.message).join("; ");
    throw new Error(
      `Contentful query failed (${response.status}): ${detail ?? response.statusText}`,
    );
  }
  return unwrap(data) as T;
}
