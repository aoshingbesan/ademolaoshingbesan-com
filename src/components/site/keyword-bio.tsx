import Link from "next/link";

import { laneHref, type Lane } from "@/lib/lanes";

// Turns lane words in the CMS bio into lane-coloured links that filter the
// grid ("design" → Design work, "engineer"/"build"/"code" → Engineering).
// Matches the live string, so it keeps working when the copy changes.
const PATTERNS: { lane: Lane; re: RegExp }[] = [
  { lane: "design", re: /^(product design(?:er)?|design(?:er|ing|s)?)$/i },
  { lane: "engineering", re: /^(design engineer|engineer(?:ing)?|build(?:s|ing)?|code|ships?)$/i },
];
const SPLIT = /\b(design engineer|product design(?:er)?|design(?:er|ing|s)?|engineer(?:ing)?|build(?:s|ing)?|code|ships?)\b/gi;

export function KeywordBio({ text }: { text: string }) {
  const parts = text.split(SPLIT);
  // Only link the first hit per lane, so the sentence doesn't turn into a
  // wall of links.
  const used = new Set<Lane>();
  return (
    <>
      {parts.map((part, i) => {
        // "design engineer" belongs to Engineering: check that lane first.
        const match = [...PATTERNS].reverse().find((p) => p.re.test(part));
        if (!match || used.has(match.lane)) return part;
        used.add(match.lane);
        return (
          <Link key={i} href={laneHref(match.lane)} scroll={false} className="kw" data-lane={match.lane}>
            {part}
          </Link>
        );
      })}
    </>
  );
}
