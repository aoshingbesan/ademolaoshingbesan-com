import type { Metadata } from "next";

import { ResumeView } from "@/components/site/resume-view";
import { ScrollButtons } from "@/components/site/scroll-buttons";
import { getAbout, getProjects, getResume } from "@/lib/payload-queries";
import { buildResume, resumeJson, resumeSections } from "@/lib/resume";
import { DESCRIPTIONS } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Résumé",
  description: DESCRIPTIONS.resume,
  alternates: { canonical: "/resume" },
};

export default async function ResumePage() {
  const [resume, about, projects] = await Promise.all([getResume(), getAbout(), getProjects()]);
  const data = buildResume(resume, about, projects);
  const sections = resumeSections(data).map(({ id, title, heading }) => ({ id, title, heading }));

  return (
    <>
      <ResumeView data={data} json={resumeJson(data)} sections={sections} />
      <ScrollButtons />
    </>
  );
}
