import { resolve } from "node:path";

import { runMigration } from "contentful-migration";

/**
 * Applies one content-model migration to the space and environment in
 * .env / .env.local. Shows the plan and asks before writing, unless --yes.
 *
 *   pnpm cf:migrate contentful/migrations/0001-content-model.ts
 */
const args = process.argv.slice(2);
const file = args.find((arg) => !arg.startsWith("--"));
const {
  CONTENTFUL_SPACE_ID: spaceId,
  CONTENTFUL_ENVIRONMENT: environmentId = "master",
  CONTENTFUL_MANAGEMENT_TOKEN: accessToken,
} = process.env;

if (!file || !spaceId || !accessToken) {
  console.error(
    "Usage: pnpm cf:migrate <migration file> [--yes]\n" +
      "Needs CONTENTFUL_SPACE_ID and CONTENTFUL_MANAGEMENT_TOKEN in .env or .env.local.",
  );
  process.exit(1);
}

const { default: migrationFunction } = await import(resolve(file));

await runMigration({
  migrationFunction,
  spaceId,
  environmentId,
  accessToken,
  yes: args.includes("--yes"),
});
