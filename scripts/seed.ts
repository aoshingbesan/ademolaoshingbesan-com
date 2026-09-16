/**
 * One-off seed: copies the content that's currently hardcoded on the site
 * (Projects/Experiments, and the Home/About page copy) into Payload, so the
 * CMS reflects what the website already shows instead of starting empty.
 * Safe to re-run — it skips anything that already has content.
 *
 * Visuals, the Home marquee images, and the About photo strip are
 * intentionally NOT seeded: they need real uploaded images, and there's
 * nothing to upload yet — they stay empty (showing placeholder tiles) until
 * real media is added through the admin UI.
 *
 * Run with: npx tsx --env-file=.env.local scripts/seed.ts
 */
import { getPayload } from "payload";

import config from "../src/payload.config";

const projects = [
  {
    title: "Project One",
    year: "2025",
    category: "Product Design",
    description: "Placeholder — migrate from Framer once restructured.",
    order: 1,
    featured: true,
  },
  {
    title: "Project Two",
    year: "2025",
    category: "AI Automation",
    description: "Placeholder — migrate from Framer once restructured.",
    order: 2,
    featured: true,
  },
  {
    title: "Project Three",
    year: "2024",
    category: "Web",
    description: "Placeholder — migrate from Framer once restructured.",
    order: 3,
    featured: true,
  },
  {
    title: "Project Four",
    year: "2024",
    category: "Product Design",
    description: "Placeholder — migrate from Framer once restructured.",
    order: 4,
    featured: true,
  },
];

const experiments = [
  {
    title: "Experiment One",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#2f6fed",
    order: 1,
  },
  {
    title: "Experiment Two",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#ff5d3a",
    order: 2,
  },
  {
    title: "Experiment Three",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#16a34a",
    order: 3,
  },
  {
    title: "Experiment Four",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#a855f7",
    order: 4,
  },
  {
    title: "Experiment Five",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#eab308",
    order: 5,
  },
  {
    title: "Experiment Six",
    description: "Placeholder — a smaller build or AI-workflow tinker to fill in.",
    color: "#0891b2",
    order: 6,
  },
];

const home = {
  tagline: "Product Designer and Design Engineer.",
  bioPara1:
    "With 5+ years of design experience and a Software Engineering " +
    "background. I work across product strategy, UX, interaction design, design " +
    "systems, and frontend development to turn complex ideas into intuitive, " +
    "production-ready products.",
  companies: [
    { name: "Design Lever Inc", url: "https://www.designleverinc.com/" },
    { name: "Zidify", url: "https://www.zidify.com/" },
    { name: "Consumatech", url: "https://consumatech.com/" },
  ],
  marqueePlaceholderCount: 4,
  testimonials: [
    {
      quote:
        "Ademola is an exceptional UI/UX Designer. He is a focused and hardworking " +
        "designer who loves to create and deliver top notch and quality works. I " +
        "definitely recommend him for any company or project.",
      name: "Oreoluwa Ayo-Fisher",
      role: "Founder @ Break Into Tech",
    },
    {
      quote:
        "Ademola's enthusiasm for design was palpable, and his dedication added " +
        "immense value to our project. Beyond his technical skills, he proved to be " +
        "an excellent communicator and a supportive team member.",
      name: "Esther Akashie",
      role: "Freelancer",
    },
    {
      quote:
        "Ademola was responsible for promoting Aquila Studio's brand through various " +
        "marketing and communication channels, both internally and externally. He is " +
        "an exceptional designer who possesses all the skills one would want in an " +
        "excellent product designer.",
      name: "Aquila Adegbola",
      role: "CEO, Aquila Studio",
    },
  ],
};

const about = {
  heroBio:
    "I'm a Design Engineer who bridges product design and software engineering to " +
    "build scalable, intuitive digital products. With 5+ years of design experience " +
    "and a software engineering background, I work across product systems, frontend " +
    "development, and AI-powered workflows — turning complex problems into " +
    "thoughtful, functional experiences across fintech, healthtech, legaltech, " +
    "logistics, and digital services.",
  currently: "Designing products, building things, and looking for interesting problems to solve.",
  stats: [
    { value: "40+", label: "Projects done" },
    { value: "6+", label: "Years of experience" },
    { value: "50k", label: "Users impacted" },
    { value: "99%", label: "Happy clients" },
  ],
  photoPlaceholderCount: 6,
  storyParagraphs: [
    {
      paragraph:
        "In 2019, I started at Prince Graphic Concepts, developing visual identities and " +
        "brand assets across Lagos, before moving into product design in 2022, taking " +
        "on freelance and contract work with early-stage startups spanning EdTech, " +
        "crypto, NGO platforms, and digital services.",
    },
    {
      paragraph:
        "From 2023 to 2026, I studied Software Engineering at African Leadership " +
        "University in Kigali, graduating as the best graduating student. It gave me " +
        "a technical foundation that shapes how I design, building with " +
        "implementation and scalability in mind, not just aesthetics.",
    },
    {
      paragraph:
        "Since 2024, I've led design on Consumatech's Inhlanyelo eFranchise Platform for " +
        "UNISA, built Zidify's fintech savings platform from scratch as Founding " +
        "Product Designer, and worked as an AI Product & Automation Designer at a " +
        "stealth legaltech startup in Dubai, designing workflows around behavioral " +
        "analytics and AI-assisted systems.",
    },
    {
      paragraph:
        "Today, I'm building and deploying AI-powered products and workflows, bringing " +
        "together six years of visual craft, product thinking, software engineering, " +
        "and analytics into one practice focused on turning complex ideas into " +
        "intuitive, intelligent, production-ready experiences.",
    },
  ],
  closingParagraph:
    "Outside of design and building, you'll probably find me watching Arsenal stress " +
    "me for 90 minutes, reading about behavioral psychology, keeping up with the " +
    "Apple ecosystem, or getting far too competitive during a card game.",
  experience: [
    {
      role: "AI Product & Automation Designer",
      company: "B2B Legal Tech Stealth Startup",
      period: "2025",
    },
    {
      role: "Founding Product Designer (Part-Time)",
      company: "Zidify",
      period: "2024 – Present",
    },
    {
      role: "Product Designer",
      company: "Consumatech Solutions",
      period: "2024 – 2025",
    },
    {
      role: "Product Designer",
      company: "Freelance & Contract",
      period: "2022 – 2023",
    },
    {
      role: "Visual & Brand Designer",
      company: "Prince Graphic Concepts",
      period: "2019 – 2022",
    },
  ],
  howIWork: [
    {
      title: "Make the hard part real early.",
      description:
        "I prototype the difficult interaction before polishing the easy screens. " +
        "The browser is part of the design process, not merely its destination.",
    },
    {
      title: "Design the system, not the screenshot.",
      description:
        "Components, content and edge cases are considered together so the " +
        "finished product stays coherent after the first release.",
    },
    {
      title: "Ship the whole thought.",
      description:
        "I move between product logic, interaction design and frontend code so " +
        "the intent survives implementation.",
    },
  ],
  skills: [
    "Product Design",
    "Design Systems",
    "Prototyping",
    "Interaction Design",
    "UX Research",
    "Frontend Engineering",
    "React & Next.js",
    "TypeScript",
    "Tailwind CSS",
    "API Integration",
    "Product Analytics",
    "AI Workflow Automation",
    "Design-to-Code Handoff",
    "Accessibility",
  ].map((skill) => ({ skill })),
  certifications: [
    { title: "Claude AI Courses", issuer: "Anthropic", date: "2026" },
    {
      title: "Artificial Intelligence Micro-Certification (AIC)™️",
      issuer: "Product School",
      date: "April 2026",
    },
    {
      title: "Product Analytics Certification",
      issuer: "Pendo x Mind the Product",
      date: "March 2026",
    },
    {
      title: "HTML, CSS & Javascript Bootcamp",
      issuer: "DEV & Design",
      date: "August 2024",
    },
    {
      title: "Google Professional UX Design Certification",
      issuer: "Coursera",
      date: "September 2023",
    },
    {
      title: "Complete Web & Mobile Designer",
      issuer: "Udemy",
      date: "December 2022",
    },
    {
      title: "Complete UI/UX Design Course for all Levels",
      issuer: "aptlearn",
      date: "December 2022",
    },
  ],
};

async function run() {
  const payload = await getPayload({ config });

  const existingProjects = await payload.count({ collection: "projects" });
  if (existingProjects.totalDocs > 0) {
    payload.logger.info(
      `Skipping projects — ${existingProjects.totalDocs} already exist.`,
    );
  } else {
    for (const project of projects) {
      await payload.create({ collection: "projects", data: project });
    }
    payload.logger.info(`Seeded ${projects.length} projects.`);
  }

  const existingExperiments = await payload.count({ collection: "experiments" });
  if (existingExperiments.totalDocs > 0) {
    payload.logger.info(
      `Skipping experiments — ${existingExperiments.totalDocs} already exist.`,
    );
  } else {
    for (const experiment of experiments) {
      await payload.create({ collection: "experiments", data: experiment });
    }
    payload.logger.info(`Seeded ${experiments.length} experiments.`);
  }

  const existingHome = await payload.findGlobal({ slug: "home" });
  if (existingHome.tagline) {
    payload.logger.info("Skipping Home global — already has content.");
  } else {
    await payload.updateGlobal({ slug: "home", data: home });
    payload.logger.info("Seeded Home global.");
  }

  const existingAbout = await payload.findGlobal({ slug: "about" });
  if (existingAbout.heroBio) {
    payload.logger.info("Skipping About global — already has content.");
  } else {
    await payload.updateGlobal({ slug: "about", data: about });
    payload.logger.info("Seeded About global.");
  }

  payload.logger.info("Done.");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
