import Link from "next/link";

import { Characters } from "@/components/site/characters";
import { NameBlock, SideBody, SideCard } from "@/components/site/identity";
import { ContactIcons } from "@/components/site/contact-icons";
import { EXPERIMENTS } from "@/lib/experiments";

export const revalidate = 60;

export default function PlaygroundAside() {
  return (
    <SideBody>
      <NameBlock title="Playground" subtitle="Interface experiments, no case study required" />
      <Characters mode="watch" />
      <SideCard className="flex flex-col flex-[2.2_1_auto]! min-h-[300px] max-[960px]:min-h-0">
        <p className="text-[15px] leading-6">
          Small interface pieces I build to sharpen the craft: the moments that make a product feel alive. A deploy
          that shows its work, a code box that forgives a typo, a total that rolls instead of jumping. Every one of
          them works, so click, drag and type.
        </p>

        <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line pt-4">
          {EXPERIMENTS.map((e, i) => (
            <li key={e.slug}>
              <a
                href={`#exp-${e.slug}`}
                className="group flex items-baseline gap-2 text-[13px] leading-5 text-muted transition-colors hover:text-ink"
              >
                <span className="label tabular text-faint">{String(i + 1).padStart(2, "0")}</span>
                <span className="group-hover:underline group-hover:underline-offset-2">{e.title}</span>
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <Link href="/" className="mono-link">See the case studies</Link>
          <ContactIcons className="-mr-1.5" />
        </div>
      </SideCard>
    </SideBody>
  );
}
