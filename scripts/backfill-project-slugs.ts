/**
 * One-off backfill: the `slug` field was added to Projects after documents
 * already existed, so existing rows have slug = null (the auto-slug hook
 * only runs on create/update, not retroactively). This sets slug on any
 * project that's missing one, via a no-op update that triggers the hook.
 *
 * Safe to re-run — skips anything that already has a slug.
 *
 * Run with: npx tsx --env-file=.env.local scripts/backfill-project-slugs.ts
 */
import { getPayload } from "payload";

import config from "../src/payload.config";

async function run() {
  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "projects",
    where: { slug: { exists: false } },
    limit: 100,
  });

  if (!docs.length) {
    payload.logger.info("Nothing to backfill — every project already has a slug.");
  } else {
    for (const doc of docs) {
      // Triggers the beforeValidate hook, which fills slug from title.
      await payload.update({ collection: "projects", id: doc.id, data: {} });
    }
    payload.logger.info(`Backfilled slugs for ${docs.length} project(s).`);
  }

  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
