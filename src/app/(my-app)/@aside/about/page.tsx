import { Characters } from "@/components/site/characters";
import { LaneDot, NameBlock, SideBody, SideCard } from "@/components/site/identity";
import { ToolLogos } from "@/components/site/tool-logos";
import { getAbout } from "@/lib/payload-queries";

export const revalidate = 60;

// Skills without a Lane set in Payload: guess from the name.
function guessSkillLane(skill: string): "design" | "engineering" | "both" {
  if (/design-to-code|handoff|accessibility/i.test(skill)) return "both";
  if (/engineer|react|next|typescript|javascript|tailwind|css|html|api|code|frontend|automation|git|node/i.test(skill))
    return "engineering";
  return "design";
}

// "4.75/5.0 (Top Graduating Student)" → "Top Graduating Student": keep the
// distinction, drop the grade.
function honour(grade?: string | null) {
  if (!grade) return null;
  const inParens = grade.match(/\(([^)]+)\)/)?.[1];
  const text = (inParens ?? grade.replace(/\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?/g, "")).trim();
  return text || null;
}


export default async function AboutAside() {
  const about = await getAbout();
  const education = about.education ?? [];
  const skills = about.skills ?? [];

  return (
    <SideBody>
      <NameBlock
        title="About me"
        subtitle={
          // Hidden on short laptop screens so the card fits without scrolling.
          <span className="label inline-flex items-center gap-2 [@media(max-height:760px)_and_(min-width:961px)]:hidden">
            <span className="text-design">Design</span>
            <span className="h-3 w-px bg-line" aria-hidden />
            <span className="text-engineering">Engineering</span>
          </span>
        }
      />
      <Characters mode="watch" />

      <SideCard className="flex flex-col flex-[2.2_1_auto]! min-h-[360px] [@media(max-height:760px)_and_(min-width:961px)]:py-4! max-[960px]:min-h-0">
        {education.map((item) => (
          <section key={`${item.degree}-${item.institution}`} className="mb-7" aria-label="Education">
            <p className="label mb-2 flex justify-between gap-4 text-faint">
              <span>Education</span>
              {item.period ? <span className="tabular font-normal normal-case tracking-normal">{item.period}</span> : null}
            </p>
            <p className="font-medium">{item.institution}</p>
            <p className="mt-1 flex items-center gap-2 text-muted">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-engineering" aria-hidden />
              {item.degree}
            </p>
            {honour(item.grade) ? (
              <p className="mt-1 flex items-center gap-2 text-muted">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-design" aria-hidden />
                {honour(item.grade)}
              </p>
            ) : null}
          </section>
        ))}

        {skills.length ? (
          <section aria-labelledby="skills-label">
            <p id="skills-label" className="label mb-2.5 text-faint">
              Skills
            </p>
            <ul className="flex flex-wrap gap-1">
              {skills.map((item) => {
                const lane = item.lane ?? guessSkillLane(item.skill);
                return (
                  <li key={item.skill} className="inline-flex items-center gap-1.5 rounded-full bg-ground px-2.5 py-[3px] text-[12px] [@media(max-height:760px)_and_(min-width:961px)]:py-[1px]">
                    <LaneDot lane={lane} />
                    {item.skill}
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="tools-label" className="mt-7">
          <p id="tools-label" className="label mb-2.5 text-faint">
            Tools
          </p>
          <ToolLogos />
        </section>

      </SideCard>
    </SideBody>
  );
}
