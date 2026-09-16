/**
 * One-off seed: copies the placeholder content that's currently hardcoded on
 * the site (Projects/Experiments) into Payload, so the CMS reflects what the
 * website already shows instead of starting empty. Safe to re-run — it skips
 * any collection that already has documents.
 *
 * Visuals is intentionally NOT seeded: every entry needs a real uploaded
 * image, and there's nothing to upload yet — it stays empty until real shots
 * are added through the admin UI.
 *
 * Run with: npx tsx --env-file=.env.local scripts/seed.ts
 */
import { getPayload } from "payload";

import config from "../src/payload.config";

const projects = [
  {
    title: "Project One",
    year: "2025",
    category: "Product Design",
    description: "Placeholder — migrate from Framer once restructured.",
    order: 1,
    featured: true,
  },
  {
    title: "Project Two",
    year: "2025",
    category: "AI Automation",
    description: "Placeholder — migrate from Framer once restructured.",
    order: 2,
    featured: true,
  },
  {
    title: "Project Three",
    year: "2024",
    category: "Web",
    description: "Placeholder — migrate from Framer once restructured.",
    order: 3,
    featured: true,
  },
  {
    title: "Project Four",
    year: "2024",
    category: "Product Design",
    description: "Placeholder — migrate from Framer once restructured.",
    order: 4,
    featured: true,
  },
];

const experiments = [
  {
    title: "Experiment One",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#2f6fed",
    order: 1,
  },
  {
    title: "Experiment Two",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#ff5d3a",
    order: 2,
  },
  {
    title: "Experiment Three",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#16a34a",
    order: 3,
  },
  {
    title: "Experiment Four",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#a855f7",
    order: 4,
  },
  {
    title: "Experiment Five",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#eab308",
    order: 5,
  },
  {
    title: "Experiment Six",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#0891b2",
    order: 6,
  },
];

async function run() {
  const payload = await getPayload({ config });

  const existingProjects = await payload.count({ collection: "projects" });
  if (existingProjects.totalDocs > 0) {
    payload.logger.info(
      `Skipping projects — ${existingProjects.totalDocs} already exist.`,
    );
  } else {
    for (const project of projects) {
      await payload.create({ collection: "projects", data: project });
    }
    payload.logger.info(`Seeded ${projects.length} projects.`);
  }

  const existingExperiments = await payload.count({ collection: "experiments" });
  if (existingExperiments.totalDocs > 0) {
    payload.logger.info(
      `Skipping experiments — ${existingExperiments.totalDocs} already exist.`,
    );
  } else {
    for (const experiment of experiments) {
      await payload.create({ collection: "experiments", data: experiment });
    }
    payload.logger.info(`Seeded ${experiments.length} experiments.`);
  }

  payload.logger.info("Done.");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
