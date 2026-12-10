"use client";

import { usePathname } from "next/navigation";

import { chatLabelFor, useChat } from "@/components/site/chat/chat-context";

// The chat launcher: the chat's own character, a floating speech bubble with
// a face, at the bottom-right. Hovering it (or focusing it) slides out the
// page's prompt beside it. Desktop only; on phones the menu has the chat.
// Hidden while the chat is open.
export function FloatingChatLauncher() {
  const { open, setOpen } = useChat();
  const label = chatLabelFor(usePathname());

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-haspopup="dialog"
      aria-label={label}
      className={`chat-float group pointer-events-none fixed bottom-7 right-7 z-50 flex items-center gap-3 transition-[opacity,transform] duration-300 ease-spring max-[960px]:hidden ${
        open ? "translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      {/* Prompt, revealed on hover / focus */}
      <span className="chat-float-label relative rounded-[18px] p-px">
        <span className="flex items-center gap-2.5 whitespace-nowrap rounded-[17px] bg-surface py-2 pl-3.5 pr-2 text-[13px] font-medium text-ink">
          {label}
          <span className="chat-float-arrow grid h-6 w-6 place-items-center rounded-full text-white" aria-hidden>
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </span>
        {/* Tail pointing to the character */}
        <span className="chat-float-tail absolute -right-[6px] top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 rounded-[2px]" aria-hidden />
      </span>

      {/* The character */}
      <span className={`chat-float-buddy cursor-pointer ${open ? "" : "pointer-events-auto"}`} aria-hidden>
        <ChatBuddy className="h-[60px] w-[67px]" />
      </span>
    </button>
  );
}

// The chat's own character: a speech bubble with a face. Its body blends the
// two lane colours, and its mouth is the three "typing" dots.
export function ChatBuddy({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 108" className={`chat-buddy overflow-visible ${className}`} aria-hidden>
      <defs>
        <linearGradient id="chatBuddyBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--design)" />
          <stop offset="1" stopColor="var(--engineering)" />
        </linearGradient>
      </defs>
      {/* Body + tail */}
      <path d="M30 8h60a22 22 0 0 1 22 22v34a22 22 0 0 1-22 22H52l-20 16 4-16h-6A22 22 0 0 1 8 64V30A22 22 0 0 1 30 8z" fill="url(#chatBuddyBody)" />
      {/* Shine */}
      <path d="M22 28c3-9 10-13 20-13" stroke="#fff" strokeOpacity=".35" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Cheeks */}
      <circle cx="30" cy="56" r="5.5" fill="#ff9ec7" opacity=".45" />
      <circle cx="90" cy="56" r="5.5" fill="#ff9ec7" opacity=".45" />
      {/* Eyes */}
      <g className="chat-buddy-eyes">
        <ellipse cx="44" cy="40" rx="10" ry="11" fill="#fff" />
        <ellipse cx="76" cy="40" rx="10" ry="11" fill="#fff" />
        <g className="chat-buddy-pupils">
          <circle cx="46" cy="42" r="5" fill="#18181b" />
          <circle cx="78" cy="42" r="5" fill="#18181b" />
          <circle cx="48" cy="39.5" r="1.5" fill="#fff" />
          <circle cx="80" cy="39.5" r="1.5" fill="#fff" />
        </g>
      </g>
      {/* Typing dots as a mouth */}
      <g className="chat-buddy-dots" fill="#fff">
        <circle cx="50" cy="64" r="3.4" />
        <circle cx="60" cy="64" r="3.4" />
        <circle cx="70" cy="64" r="3.4" />
      </g>
    </svg>
  );
}
