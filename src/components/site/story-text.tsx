import fs from "node:fs";
import path from "node:path";
import { Fragment } from "react";

// Renders a CMS story paragraph with two lightweight conventions, so the copy
// stays editable in Payload:
//   **double asterisks**  → bold
//   design / engineering words → automatically in their lane colour
//     (design, designer, product design, graphic design → violet;
//      engineer, engineering, software engineering → green)
//   {icon:name}           → an inline image from public/icons/name.svg|png|webp
//     (e.g. {icon:arsenal}); renders nothing until that file exists.

function inlineIcon(name: string) {
  for (const ext of ["svg", "png", "webp"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "icons", `${name}.${ext}`))) {
      return `/icons/${name}.${ext}`;
    }
  }
  return null;
}

function withIcons(text: string, keyPrefix: string) {
  return text.split(/(\{icon:[a-z0-9-]+\})/gi).map((part, i) => {
    const name = part.match(/^\{icon:([a-z0-9-]+)\}$/i)?.[1];
    if (!name) return <Fragment key={`${keyPrefix}-i${i}`}>{colour(part, `${keyPrefix}-${i}`)}</Fragment>;
    const src = inlineIcon(name.toLowerCase());
    return src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img key={`${keyPrefix}-i${i}`} src={src} alt="" className="mx-0.5 inline-block h-[1.2em] w-auto align-[-0.25em]" />
    ) : null;
  });
}

const LANE_WORDS = /\b(graphic design|product design|design(?:er|ers|ing|ed|s)?|software engineering|engineer(?:ing|s)?)\b/gi;

function colour(text: string, keyPrefix: string) {
  return text.split(LANE_WORDS).map((part, i) => {
    if (!part) return null;
    if (i % 2 === 1) {
      const lane = /engineer/i.test(part) ? "text-engineering" : "text-design";
      return (
        <span key={`${keyPrefix}-${i}`} className={lane}>
          {part}
        </span>
      );
    }
    return <Fragment key={`${keyPrefix}-${i}`}>{part}</Fragment>;
  });
}

export function StoryText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((chunk, i) =>
        chunk.startsWith("**") && chunk.endsWith("**") ? (
          <strong key={i} className="font-semibold text-ink">
            {withIcons(chunk.slice(2, -2), `b${i}`)}
          </strong>
        ) : (
          <Fragment key={i}>{withIcons(chunk, `t${i}`)}</Fragment>
        ),
      )}
    </>
  );
}
