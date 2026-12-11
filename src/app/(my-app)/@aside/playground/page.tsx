import Link from "next/link";

import { Characters } from "@/components/site/characters";
import { NameBlock, SideBody, SideCard } from "@/components/site/identity";

export const revalidate = 60;

export default function PlaygroundAside() {
  return (
    <SideBody>
      <NameBlock title="Playground" subtitle="Experiments and visuals, no case study required" />
      <Characters mode="watch" />
      <SideCard className="flex flex-col flex-[2.2_1_auto]! min-h-[300px] max-[960px]:min-h-0">
        <p className="text-[15px] leading-6">
          Smaller builds, interface experiments, AI-workflow tinkering and one-off visual work. The things I make
          to learn, or just because.
        </p>
        <p className="mt-auto pt-6">
          <Link href="/" className="mono-link">See the case studies</Link>
        </p>
      </SideCard>
    </SideBody>
  );
}
