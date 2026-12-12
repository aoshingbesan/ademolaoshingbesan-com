"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { chatLabelFor, useChat } from "@/components/site/chat/chat-context";
import { ChatBuddy } from "@/components/site/chat/chat-launcher";
import { track } from "@/lib/analytics";

// FRONT-END PREVIEW of the "Ask about my work" chat. No AI is connected yet:
// replies are placeholder text streamed word by word so the look and feel can
// be judged. The real version will call Claude Sonnet 5.5 from a server route
// (see TODO.md §7) and keep this exact UI.

type Message = { id: number; role: "user" | "assistant"; text: string };

// Suggested questions tailored to the page the visitor is on.
function suggestionsFor(pathname: string, pageTitle: string): string[] {
  if (pathname.startsWith("/projects/")) {
    return [
      "What was your role on this project?",
      "What was the hardest decision?",
      "What were the results?",
    ];
  }
  if (pathname.startsWith("/about")) {
    return ["What tools do you use?", "Where did you study?", "How do you work with engineers?"];
  }
  if (pathname.startsWith("/playground")) {
    return ["What are these experiments?", "What do you build for fun?", "Which tools do you use?"];
  }
  return [
    "What do you do, in one line?",
    "Show me your engineering work",
    `How can I hire ${pageTitle.split(" ")[0] || "you"}?`,
  ];
}

// Placeholder answers for the preview only.
function previewAnswer(question: string, pageTitle: string): string {
  const q = question.toLowerCase();
  if (/hire|contact|email|reach/.test(q))
    return "The quickest way is email: use the Email icon on the Home card. He's open to product design and design engineering work, from early product shaping to shipping the front end.";
  if (/tool/.test(q))
    return "Figma for design, then React, Next.js, TypeScript and Tailwind to build it. For data and automation: Supabase, PostHog, n8n, Zapier and Claude. The full list is on the About page under Tools.";
  if (/role/.test(q))
    return `On "${pageTitle}", he led the design end to end: research, the design system and the main screens, working closely with the engineers so what shipped matched the design.`;
  if (/hardest|decision/.test(q))
    return "The hardest call was building a foundation before redesigning: setting up a design system first, so every later screen stayed consistent. It slowed the start but sped up everything after.";
  if (/result|impact|metric/.test(q))
    return "The case study reports an 80% drop in onboarding drop-off and about 50% more new users, plus fewer negative reports in PostHog. Scroll to “How I measured success” for the details.";
  if (/what do you do|one line|who are you|what does he do/.test(q))
    return "He's a product designer and design engineer: he designs the experience, then builds the front end himself, so what ships is what was designed. Right now: Design Lever Inc, Unda Studio and Zidify.";
  if (/engineering work|engineering/.test(q))
    return "Switch the filter at the top to Engineering to see those projects, like the LadX logistics dashboard. Each case study has a Tell view (the story) and, where available, a Show view (the designs).";
  if (/study|school|degree/.test(q))
    return "He studied Software Engineering at African Leadership University (2023–2026) and graduated as the top graduating student.";
  return "I answer questions about Ademola's work, using what's on this site. Try one of the suggestions, or ask about a project, his tools, or how to get in touch.";
}

export function ChatPanel() {
  const { open, setOpen } = useChat();
  const pathname = usePathname();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [pageTitle, setPageTitle] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const nextId = useRef(1);
  const timer = useRef<number | null>(null);

  // Read the current page's title when the panel opens (page-aware context).
  useEffect(() => {
    if (!open) return;
    const title = document.querySelector(".side h1")?.textContent?.trim() ?? "";
    // Deferred so the state update doesn't run synchronously inside the effect.
    const t = window.setTimeout(() => setPageTitle(title), 0);
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, pathname, setOpen]);

  // Keep the newest message in view.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages]);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  function ask(question: string) {
    const q = question.trim();
    if (!q || streaming) return;
    track("chat_message_sent", { page: pathname }); // never the message text
    const answer = previewAnswer(q, pageTitle);
    const userMsg: Message = { id: nextId.current++, role: "user", text: q };
    const botId = nextId.current++;
    setMessages((m) => [...m, userMsg, { id: botId, role: "assistant", text: "" }]);
    setInput("");
    setStreaming(true);
    // Stream the placeholder answer word by word, like the real thing will.
    const words = answer.split(" ");
    let i = 0;
    timer.current = window.setInterval(() => {
      i += 1;
      setMessages((m) => m.map((msg) => (msg.id === botId ? { ...msg, text: words.slice(0, i).join(" ") } : msg)));
      if (i >= words.length) {
        if (timer.current) clearInterval(timer.current);
        setStreaming(false);
      }
    }, 45);
  }

  const suggestions = suggestionsFor(pathname, pageTitle);

  return (
    <>
      {/* Scrim (phones only, behind the bottom sheet) */}
      <div
        className={`fixed inset-0 z-[70] bg-ink/30 backdrop-blur-[2px] transition-opacity duration-300 min-[961px]:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />

      <section
        role="dialog"
        aria-modal="false"
        aria-label={chatLabelFor(pathname)}
        inert={!open}
        className={`fixed z-[75] flex flex-col overflow-hidden bg-surface shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-line transition-[opacity,transform] duration-300 ease-spring
          bottom-0 left-0 right-0 h-[86vh] rounded-t-[24px]
          min-[961px]:bottom-6 min-[961px]:left-auto min-[961px]:right-6 min-[961px]:h-[580px] min-[961px]:max-h-[calc(100vh-48px)] min-[961px]:w-[400px] min-[961px]:rounded-[24px]
          ${open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      >
        {/* Header */}
        <header className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-ground" aria-hidden>
            <ChatBuddy className="h-[30px] w-[33px] translate-y-[3px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold leading-tight">{chatLabelFor(pathname)}</p>
            <p className="mt-0.5 truncate text-[12px] text-muted">
              {pathname === "/" || !pageTitle ? "Knows the whole site" : <>Knows this page: {pageTitle}</>}
            </p>
          </div>
          <span className="label rounded-full bg-ground px-2 py-1 text-[10px] text-faint">Preview</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-ground hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        {/* Messages */}
        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
          {/* Welcome */}
          <div className="flex gap-2.5">
            <Avatar />
            <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-ground px-3.5 py-2.5 text-[14px] leading-5">
              Hi! I can answer questions about Ademola&rsquo;s work, using what&rsquo;s on this site
              {pageTitle ? <>, including this page</> : null}. What would you like to know?
            </div>
          </div>

          {messages.length === 0 ? (
            <div className="flex flex-wrap gap-2 pl-[42px]">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border border-line bg-surface px-3 py-1.5 text-left text-[13px] transition-colors hover:bg-ground"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}

          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-ink px-3.5 py-2.5 text-[14px] leading-5 text-on-ink">{m.text}</div>
              </div>
            ) : (
              <div key={m.id} className="flex gap-2.5">
                <Avatar />
                <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-ground px-3.5 py-2.5 text-[14px] leading-5">
                  {m.text || <TypingDots />}
                </div>
              </div>
            ),
          )}
        </div>

        {/* Input */}
        <form
          className="border-t border-line p-3"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <div className="flex items-end gap-2 rounded-2xl bg-ground p-1.5 pl-3.5 focus-within:ring-2 focus-within:ring-mode">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  ask(input);
                }
              }}
              rows={1}
              maxLength={500}
              placeholder="Ask a question…"
              aria-label="Your question"
              className="max-h-28 min-h-[36px] flex-1 resize-none bg-transparent py-2 text-[14px] leading-5 outline-none! placeholder:text-faint"
            />
            <button
              type="submit"
              disabled={!input.trim() || streaming}
              aria-label="Send"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-on-ink transition-opacity disabled:opacity-30"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
          <p className="mt-2 px-1 text-center text-[11px] leading-4 text-faint">
            AI answers from this site&rsquo;s content and can be wrong. Messages are processed by an AI provider; questions are logged anonymously.
          </p>
        </form>
      </section>
    </>
  );
}

function Avatar() {
  return (
    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-ground" aria-hidden>
      <ChatBuddy className="h-[24px] w-[27px] translate-y-[2px]" />
    </span>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex gap-1 py-1" aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-faint" style={{ animationDelay: `${i * 120}ms` }} />
      ))}
    </span>
  );
}
