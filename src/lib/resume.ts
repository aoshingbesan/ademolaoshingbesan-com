import { TOOL_NAMES } from "@/components/site/tool-logos";
import type { Lane } from "@/lib/lanes";
import {
  hasCaseStudy,
  projectHref,
  projectLane,
  type PayloadAbout,
  type PayloadProject,
  type PayloadResume,
} from "@/lib/payload-queries";
import { site } from "@/lib/site-data";

// The web résumé (/resume). The detailed content lives in the Résumé global
// in Payload (src/globals/Resume.ts); skills, tools and the fallback summary
// come from About. If the Résumé global is empty, a shorter résumé is built
// from About and Projects so the page always works.

export type LaneTag = Lane | "both";

export type ResumeEntry = {
  role: string;
  organisation: string;
  location: string;
  period: string;
  blurb: string;
  lane: LaneTag | null;
  highlights: string[];
};

export type ResumeData = {
  name: string;
  title: string;
  summary: string;
  updated: string;
  contact: { label: string; value: string; href: string }[];
  education: { institution: string; degree: string; period: string; honours: string; courses: { title: string; text: string }[] }[];
  experience: ResumeEntry[];
  projects: { title: string; subtitle: string; description: string; link: string | null; linkLabel: string; lane: LaneTag | null }[];
  leadership: ResumeEntry[];
  additionalLeadership: string;
  community: ResumeEntry[];
  awards: string[];
  skills: { design: string[]; engineering: string[]; both: string[] };
  tools: string[];
  certifications: { title: string; issuer: string; date: string }[];
};

function roleLane(role: string): LaneTag {
  if (/automation|\bai\b/i.test(role) && /design/i.test(role)) return "both";
  if (/engineer|develop|frontend/i.test(role)) return "engineering";
  return "design";
}

function skillLane(skill: string): LaneTag {
  if (/design-to-code|handoff|accessibility/i.test(skill)) return "both";
  if (/engineer|react|next|typescript|javascript|tailwind|css|html|api|code|frontend|automation|git|node/i.test(skill))
    return "engineering";
  return "design";
}

const plain = (text?: string | null) => (text ?? "").replace(/\*/g, "").trim();

// The About bio is written to follow the name ("a product designer who…");
// on its own it needs a subject.
function firstPerson(text: string) {
  if (/^an? /.test(text)) return `I'm ${text}`;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

type GlobalEntry = NonNullable<PayloadResume["experience"]>[number];

function entry(e: GlobalEntry, guessLane: boolean): ResumeEntry {
  return {
    role: e.role,
    organisation: e.organisation,
    location: e.location ?? "",
    period: e.period ?? "",
    blurb: e.blurb ?? "",
    lane: e.lane ?? (guessLane ? roleLane(e.role) : null),
    highlights: (e.highlights ?? []).map((x) => x.text).filter(Boolean),
  };
}

function common(about: PayloadAbout) {
  const skills: ResumeData["skills"] = { design: [], engineering: [], both: [] };
  for (const s of about.skills ?? []) skills[s.lane ?? skillLane(s.skill)].push(s.skill);
  return {
    name: site.name,
    updated: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
    contact: [
      { label: "Email", value: site.email, href: `mailto:${site.email}` },
      { label: "LinkedIn", value: "in/ademola-oshingbesan", href: site.links.linkedin },
      { label: "Site", value: "ademolaoshingbesan.com", href: "https://ademolaoshingbesan.com" },
      { label: "GitHub", value: `@${site.githubUsername}`, href: `https://github.com/${site.githubUsername}` },
    ],
    skills,
    tools: TOOL_NAMES,
  };
}

export function buildResume(resume: PayloadResume | null, about: PayloadAbout, projects: PayloadProject[]): ResumeData {
  const bio = firstPerson(plain(about.heroBio));

  if (resume) {
    return {
      ...common(about),
      title: resume.title || "Product Designer & Design Engineer",
      summary: plain(resume.summary) || bio,
      education: (resume.education ?? []).map((e) => ({
        institution: e.institution,
        degree: e.degree,
        period: e.period ?? "",
        honours: e.honours ?? "",
        courses: (e.courseGroups ?? []).map((g) => ({ title: g.title, text: g.text })),
      })),
      experience: (resume.experience ?? []).map((e) => entry(e, true)),
      projects: (resume.projects ?? []).map((p) => ({
        title: p.title,
        subtitle: p.subtitle ?? "",
        description: p.description ?? "",
        link: p.link?.trim() || null,
        linkLabel: p.linkLabel?.trim() || "View",
        lane: p.lane ?? null,
      })),
      leadership: (resume.leadership ?? []).map((e) => entry(e as GlobalEntry, false)),
      additionalLeadership: resume.additionalLeadership ?? "",
      community: (resume.community ?? []).map((e) => entry(e as GlobalEntry, false)),
      awards: (resume.awards ?? []).map((a) => a.text),
      certifications: (resume.certifications ?? []).map((c) => ({ title: c.title, issuer: c.issuer ?? "", date: c.date ?? "" })),
    };
  }

  // Fallback: the short version from About + Projects.
  return {
    ...common(about),
    title: "Product Designer & Design Engineer",
    summary: bio,
    education: (about.education ?? []).map((e) => ({
      institution: e.institution,
      degree: e.degree,
      period: e.period ?? "",
      honours: e.grade ?? "",
      courses: [],
    })),
    experience: (about.experience ?? []).map((job) => ({
      role: job.role,
      organisation: job.company,
      location: "",
      period: job.period ?? "",
      blurb: "",
      lane: job.lane ?? roleLane(job.role),
      highlights: [],
    })),
    projects: projects
      .filter((p) => !p.wip && !/^project (one|two|three|four)$/i.test(p.title.trim()))
      .map((p) => ({
        title: p.title.replace(" — [TODO]", ""),
        subtitle: p.role ?? "",
        description: plain(p.tldr) || plain(p.description),
        link: hasCaseStudy(p) ? projectHref(p) : (p.liveUrl ?? projectHref(p)),
        linkLabel: hasCaseStudy(p) ? "Case study" : "Live site",
        lane: projectLane(p),
      })),
    leadership: [],
    additionalLeadership: "",
    community: [],
    awards: [],
    certifications: (about.certifications ?? []).map((c) => ({ title: c.title, issuer: c.issuer ?? "", date: c.date ?? "" })),
  };
}

// Which sections the page will show, in order (also drives the side list).
export function resumeSections(r: ResumeData) {
  return [
    // title: short, for the side list; heading: the section heading on the page.
    { id: "education", title: "Education", heading: "Educational background", show: r.education.length > 0 },
    { id: "experience", title: "Experience", heading: "Professional work experience", show: r.experience.length > 0 },
    { id: "projects", title: "Selected projects", heading: "Selected projects", show: r.projects.length > 0 },
    {
      id: "leadership",
      title: "Leadership",
      heading: "Leadership and university engagement",
      show: r.leadership.length > 0 || Boolean(r.additionalLeadership),
    },
    { id: "community", title: "Community & impact", heading: "Community engagement and social impact", show: r.community.length > 0 },
    { id: "awards", title: "Awards & recognition", heading: "Awards, scholarships and recognition", show: r.awards.length > 0 },
    { id: "skills", title: "Skills & tools", heading: "Skills and tools", show: true },
    { id: "certifications", title: "Certifications", heading: "Certifications", show: r.certifications.length > 0 },
  ].filter((s) => s.show);
}

// The same résumé as JSON, loosely following the JSON Resume shape.
export function resumeJson(r: ResumeData) {
  const entryJson = (e: ResumeEntry) => ({
    position: e.role,
    name: e.organisation,
    location: e.location || undefined,
    period: e.period,
    summary: e.blurb || undefined,
    highlights: e.highlights,
  });
  return {
    basics: {
      name: r.name,
      label: r.title,
      summary: r.summary,
      email: r.contact.find((c) => c.label === "Email")?.value,
      url: "https://ademolaoshingbesan.com",
      profiles: r.contact.filter((c) => c.label === "LinkedIn" || c.label === "GitHub").map((c) => ({ network: c.label, url: c.href })),
    },
    education: r.education.map((e) => ({ institution: e.institution, studyType: e.degree, period: e.period, honours: e.honours, courses: e.courses })),
    work: r.experience.map(entryJson),
    projects: r.projects.map((p) => ({ name: p.title, description: p.subtitle, summary: p.description, url: p.link ?? undefined })),
    leadership: r.leadership.map(entryJson),
    volunteer: r.community.map(entryJson),
    awards: r.awards,
    skills: r.skills,
    tools: r.tools,
    certificates: r.certifications.map((c) => ({ name: c.title, issuer: c.issuer, date: c.date })),
  };
}
