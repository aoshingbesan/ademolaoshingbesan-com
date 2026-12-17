import type { Metadata } from "next";

import { ExperimentWall } from "@/components/site/playground/wall";
import { ScrollButtons } from "@/components/site/scroll-buttons";
import { EXPERIMENTS } from "@/lib/experiments";
import { DESCRIPTIONS } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Playground",
  description: DESCRIPTIONS.playground,
  alternates: { canonical: "/playground" },
};

// The Playground is all live UI experiments, built in code (src/lib/experiments.ts).
export default function PlaygroundPage() {
  return (
    <>
      <ExperimentWall experiments={EXPERIMENTS} />
      <ScrollButtons />
    </>
  );
}
