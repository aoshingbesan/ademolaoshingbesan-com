// The live experiments on the Playground. Each one is a small interactive
// component in src/components/site/playground/ (matched by slug in index.tsx).
// The title and blurb show under the card and feed the chat's site knowledge.

export type Experiment = { slug: string; title: string; blurb: string };

export const EXPERIMENTS: Experiment[] = [
  { slug: "deploy", title: "Deploy button", blurb: "A deploy that shows its work: stages fill in turn, the log ticks over, then it goes live." },
  { slug: "shipment", title: "Parcel tracker", blurb: "Step a parcel from Lagos to Nairobi; it ends with a delivered stamp." },
  { slug: "dose", title: "Slide to take", blurb: "A drag-to-confirm control for logging a daily dose, with undo." },
  { slug: "contrast", title: "Contrast checker", blurb: "Pick a colour and see the WCAG contrast ratio and grade change live." },
  { slug: "command", title: "Command menu", blurb: "Type to filter, arrow keys to move, Enter to run, with matches highlighted as you type." },
  { slug: "otp", title: "One-time code", blurb: "A six-digit code input that shakes on a wrong code and unlocks on the right one." },
  { slug: "voice-note", title: "Voice note", blurb: "A voice-note player with a seekable waveform, speed control and a typed-out transcript." },
  { slug: "split", title: "Split the bill", blurb: "Tap friends in or out and watch everyone's share recalculate, then send requests." },
  { slug: "upload", title: "File upload", blurb: "Three files upload at their own pace; one drops out part way and can be retried." },
  { slug: "seats", title: "Seat picker", blurb: "Pick seats on a Lagos to Ibadan bus; the total rolls and Book holds them." },
  { slug: "password", title: "Password strength", blurb: "Rules tick off as you type and the meter fills, or let it suggest a strong one." },
  { slug: "feedback", title: "Page feedback", blurb: "A five-face rating that asks the right follow-up and sends with a paper plane." },
];
