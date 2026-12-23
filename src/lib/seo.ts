// SEO helpers: the site URL, page descriptions and JSON-LD structured data.
import { site } from "@/lib/site-data";

export const SITE_URL = "https://ademolaoshingbesan.com";
export const JOB_TITLE = "Product Designer & Design Engineer";

export const DESCRIPTIONS = {
  home: "Ademola Oshingbesan is a Product Designer and Design Engineer. He designs the experience and builds the frontend himself, helping early-stage teams ship fast, reliable products.",
  about:
    "About Ademola Oshingbesan: from graphic design in Lagos to product design and a software engineering degree. Experience, skills, tools and what he's like to work with.",
  playground: "Live interface experiments by Ademola Oshingbesan: small interactive components you can click, drag and type into.",
  resume:
    "Résumé of Ademola Oshingbesan, Product Designer & Design Engineer: education, experience, selected projects, leadership, awards and certifications.",
};

/** schema.org Person: who the site is about. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: site.name,
    url: SITE_URL,
    image: `${SITE_URL}${site.photo}`,
    jobTitle: JOB_TITLE,
    email: `mailto:${site.email}`,
    alumniOf: { "@type": "CollegeOrUniversity", name: "African Leadership University" },
    knowsAbout: ["Product design", "Design systems", "UX research", "Frontend engineering", "React", "Next.js", "TypeScript"],
    sameAs: [
      site.links.linkedin,
      `https://github.com/${site.githubUsername}`,
      site.links.dribbble,
      site.links.behance,
    ],
  };
}

/** schema.org CreativeWork for a case study. */
export function caseStudyJsonLd(p: { title: string; slug: string; description?: string; year?: string | null; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    url: `${SITE_URL}/projects/${p.slug}`,
    description: p.description,
    dateCreated: p.year || undefined,
    image: p.image,
    author: { "@id": `${SITE_URL}/#person` },
    creator: { "@type": "Person", name: site.name, url: SITE_URL },
  };
}

/** Safe to drop into a <script type="application/ld+json">. */
export function jsonLdString(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
