"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { apiVersion, dataset, projectId } from "@/sanity/env";
import { schema } from "@/sanity/schemaTypes";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool(),
    // Lets you poke at content with raw GROQ queries from inside Studio —
    // handy while we're still shaping the schema.
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
