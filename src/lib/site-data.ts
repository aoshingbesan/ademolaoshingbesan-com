// Shared identity/contact data used across every page of the site.
// Page-specific copy (Home's hero bio, About's long-form bio, etc.) lives in
// each page's own file — this is only what's reused everywhere (nav, footer).

export const site = {
  name: "Ademola Oshingbesan",
  // TODO(Ademola): confirm this — inferred from your email/Dribbble handle
  // ("adeoluwaademola245", "Adeoluwa245"). Change or remove if wrong.
  popularKnownAs: "ADE",
  email: "adeoluwaademola245@gmail.com",
  photo: "/Ademola_OshingbesanHeadshot.png",
  // TODO(Ademola): drop your resume PDF at public/resume.pdf — this path will
  // then just work.
  resumeUrl: "/resume.pdf",
  // TODO(Ademola): confirm this is the right GitHub handle — inferred from
  // this repo's own remote (github.com/aoshingbesan/...).
  githubUsername: "aoshingbesan",
  links: {
    linkedin: "https://www.linkedin.com/in/ademola-oshingbesan-87548121b/",
    framer: "https://ademolaoshingbesan.framer.website/",
    dribbble: "https://dribbble.com/Adeoluwa245",
    behance: "https://www.behance.net/ademolaoshingbesan",
    contra: "https://contra.com/oshingbesan_ademola_y96aakt1",
  },
};

// Experience and Services used to live here as hardcoded arrays. Experience
// is now editable content on the About global (src/globals/About.ts) via
// Payload; Services was unused dead code (the About page's Services section
// was removed earlier). Both were deleted from this file accordingly.
