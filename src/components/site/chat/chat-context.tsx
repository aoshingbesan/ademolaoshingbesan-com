"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Open/close state for the "Ask about my work" chat, shared by every
// launcher (left card pill, mobile menu) and the panel itself.

type ChatState = { open: boolean; setOpen: (open: boolean) => void };

const ChatContext = createContext<ChatState | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <ChatContext.Provider value={{ open, setOpen }}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside <ChatProvider>");
  return ctx;
}

// The chat's label for the page the visitor is on.
export function chatLabelFor(pathname: string): string {
  if (pathname.startsWith("/projects/")) return "Ask about this case study";
  if (pathname.startsWith("/about")) return "Ask more about me";
  if (pathname.startsWith("/resume")) return "Ask about my experience";
  if (pathname.startsWith("/playground")) return "Ask about the playground";
  return "Ask about my work";
}
