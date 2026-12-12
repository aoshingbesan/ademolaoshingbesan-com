import { Suspense } from "react";

import { Characters, HomeCharacters } from "@/components/site/characters";
import { HomeName } from "@/components/site/home-name";
import { CornerArrow } from "@/components/site/icons";
import { NameBlock, SideBody, SideCard } from "@/components/site/identity";
import { KeywordBio } from "@/components/site/keyword-bio";
import { PillLink } from "@/components/site/pill-link";
import { getAbout, getHome } from "@/lib/payload-queries";
import { site } from "@/lib/site-data";
import { ContactIcons } from "@/components/site/contact-icons";

export const revalidate = 60;

// Home's identity column: name, the two characters (the lane filter), and
// the bio card with current roles.

export default async function HomeAside() {
  const [home, about] = await Promise.all([getHome(), getAbout()]);
  // Three latest roles: anything current first, then the rest in Payload order.
  const isCurrent = (period?: string | null) =>
    /present|now|current/i.test(period ?? "");
  const experience = (about.experience ?? []).map((job) => ({
    ...job,
    current: isCurrent(job.period),
  }));
  const roles = [
    ...experience.filter((j) => j.current),
    ...experience.filter((j) => !j.current),
  ].slice(0, 3);
  const bio = home.bioPara1 || about.heroBio || "";

  return (
    <SideBody>
      <Suspense fallback={<NameBlock compact title={site.name} />}>
        <HomeName name={site.name} />
      </Suspense>

      <Suspense fallback={<Characters mode="home" />}>
        <HomeCharacters />
      </Suspense>

      <SideCard className="flex flex-col flex-[2.2_1_auto]! min-h-[360px] max-[960px]:min-h-0">
        {bio ? (
          <p className="text-[15px] leading-6">
            <KeywordBio text={bio} />
          </p>
        ) : null}
        {home.introBold ? (
          <p className="mt-3 text-[15px] leading-6 text-muted">
            {home.introBold}
          </p>
        ) : null}

        {/* Links + contact, centred in the space between the bio and the roles. */}
        <div className="flex flex-1 flex-col justify-center py-5 [@media(max-height:760px)_and_(min-width:961px)]:py-2">
          <div className="space-y-2 text-[15px] leading-6 [@media(max-height:760px)_and_(min-width:961px)]:space-y-1">
            <p>
              Check out my <PillLink href="/playground">Playground</PillLink>
            </p>
            <p>
              Learn more <PillLink href="/about">About me</PillLink>
            </p>
            <p>
              See my{" "}
<PillLink href="/resume">Résumé</PillLink>
            </p>
            {/* Or say hi: small plain icons on the same line. */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Or say hi</span>
              <ContactIcons />
            </div>
          </div>
        </div>

        {/* Latest roles, no heading: current first, then the most recent past ones. */}
        {roles.length ? (
          <ul className="space-y-2.5" aria-label="Latest roles">
            {roles.map((job) => (
              <li
                key={`${job.role}-${job.company}`}
                className="flex items-start gap-2.5"
              >
                <CornerArrow className="h-4 w-4 shrink-0 translate-y-[1px] text-mode" />
                <span>
                  <span className="font-medium text-ink">
                    {job.current ? null : "Prev. "}
                    {job.role}
                  </span>{" "}
                  <span className="text-muted">@ {job.company}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </SideCard>
    </SideBody>
  );
}
