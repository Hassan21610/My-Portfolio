"use client";

import { Bot, Send, X } from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const fallback =
  "I do not have that information on this portfolio, but you can contact Hassan directly.";

const quickPrompts = [
  "What projects has Hassan built?",
  "What tech stack does Hassan use?",
  "Is Hassan open to internships?",
];

// Local-only portfolio assistant. No external API calls, no API keys, and no persisted message storage.
export function AskHassanChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi, I'm Ask Hassan. I can answer questions about Hassan's projects, skills, experience, education, and contact links.",
    },
  ]);

  const visibleMessages = useMemo(() => messages.slice(-8), [messages]);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ block: "end" });
    }
  }, [messages, open]);

  const submitQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) {
      return;
    }

    setMessages((current) => [
      ...current,
      { role: "user", content: trimmed },
      { role: "assistant", content: answerPortfolioQuestion(trimmed) },
    ]);
    setInput("");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitQuestion(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[90]">
      {open ? (
        <div className="glass-panel flex h-[min(600px,calc(100dvh-2.5rem))] w-[min(390px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-lg border-wine/50 shadow-wine">
          <div className="shrink-0 flex items-center justify-between border-b border-soft/10 bg-pitch/80 p-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-lime/20 bg-lime/10 text-lime">
                <Bot size={19} />
              </span>
              <div>
                <p className="font-display text-lg font-bold uppercase leading-none text-soft">Ask Hassan</p>
                <p className="mt-1 text-xs text-muted">Portfolio Assistant</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close Ask Hassan chat"
              onClick={() => setOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-soft/10 bg-soft/5 text-muted transition hover:border-wine/70 hover:text-soft focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
            >
              <X size={17} />
            </button>
          </div>

          <div className="blackline-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
            {visibleMessages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`max-w-[86%] rounded-lg border px-3 py-2 text-sm leading-6 ${
                    message.role === "user"
                      ? "border-lime/30 bg-lime/10 text-soft"
                      : "border-soft/10 bg-graphite/70 text-muted"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="shrink-0 border-t border-soft/10 p-4">
            <div className="mb-3 flex max-h-24 flex-wrap gap-2 overflow-y-auto pr-1">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitQuestion(prompt)}
                  className="rounded-md border border-wine/25 bg-pitch/70 px-2.5 py-1.5 text-left text-[11px] text-muted transition hover:border-lime/40 hover:text-soft focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Hassan..."
                aria-label="Ask Hassan a portfolio question"
                className="min-w-0 flex-1 rounded-md border border-soft/10 bg-pitch/80 px-3 py-3 text-sm text-soft outline-none transition placeholder:text-muted focus:border-lime/50 focus:ring-2 focus:ring-lime/30"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-lime text-pitch transition hover:bg-soft focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <button
          type="button"
          aria-label="Open Ask Hassan portfolio assistant"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-3 rounded-lg border border-wine/50 bg-pitch/90 px-4 py-3 text-soft shadow-wine backdrop-blur-xl transition hover:border-lime/50 hover:text-lime focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-lime text-pitch">
            <Bot size={18} />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block font-display text-sm font-bold uppercase tracking-[0.16em]">Ask Hassan</span>
            <span className="text-xs text-muted">Portfolio Assistant</span>
          </span>
        </button>
      )}
    </div>
  );
}

function answerPortfolioQuestion(question: string) {
  const q = question.toLowerCase();

  if (matches(q, ["experience", "future interns", "fine sports", "sales manager", "prompt engineering internship"])) {
    return "Hassan's experience includes Future Interns - Prompt Engineering Internship, Remote, March 2026 to April 2026; and Fine Sports International - Sales Manager, Part-time Remote, Nov 2024 to Present.";
  }

  if (matches(q, ["project", "projects", "built", "builds", "portfolio"])) {
    return "Hassan's featured projects include ForgeFit AI, ViralFlow AI, MedWave Control, and ShadowClone. His broader portfolio also includes FreeZonePilot AI and Marketly Landing Page.";
  }

  if (matches(q, ["forgefit", "fitness", "trainer", "workout"])) {
    return "ForgeFit AI is an AI-powered fitness web app that turns a webcam into a virtual personal trainer with pose tracking, rep counting, live form feedback, workout analytics, nutrition logging, and body metrics. Tech includes Next.js, TypeScript, Tailwind CSS, Supabase, MediaPipe, Recharts, Zustand, Framer Motion, and Vercel. GitHub: https://github.com/Hassan21610/Forge-fit-AI";
  }

  if (matches(q, ["viralflow", "content", "repurpose", "newsletter", "tiktok", "linkedin", "twitter"])) {
    return "ViralFlow AI is a SaaS content repurposing platform that turns videos, podcasts, transcripts, or notes into content for LinkedIn, X/Twitter, TikTok, newsletters, and blogs. Tech includes Next.js, TypeScript, Tailwind CSS, Clerk, Supabase, OpenAI SDK, and Vercel. GitHub: https://github.com/Hassan21610/Viral-Flow-AI";
  }

  if (matches(q, ["medwave", "healthcare", "gesture", "opencv", "mediapipe"])) {
    return "MedWave Control is a gesture-based healthcare interaction system for controlling digital workflows using hand gestures instead of physical contact. Tech includes Python, MediaPipe, OpenCV, and PyAutoGUI. GitHub: https://github.com/Hassan21610/medwave";
  }

  if (matches(q, ["shadowclone", "shadow", "cyber", "security", "identity", "biometric"])) {
    return "ShadowClone is an AI continuous identity assurance prototype using behavioural biometrics, face presence detection, mouse patterns, keystroke dynamics, and real-time risk scoring. GitHub: https://github.com/Hassan21610/Shadow-clone-";
  }

  if (matches(q, ["freezone", "compliance", "vat", "ocr", "tax"])) {
    return "FreeZonePilot AI is an AI-powered compliance intelligence engine for UAE free zone solopreneurs, supporting VAT monitoring, OCR invoice extraction, corporate tax tracking, and compliance risk analysis.";
  }

  if (matches(q, ["marketly", "landing", "carrefour", "html", "css"])) {
    return "Marketly Landing Page is a responsive Carrefour Hypermarket landing page focused on copy, product variety, affordability, and customer trust. Tech: HTML and CSS. GitHub: https://github.com/Hassan21610/Marketly-landing";
  }

  if (matches(q, ["skill", "skills", "stack", "tech", "technology", "tools"])) {
    return "Hassan's skills include Next.js, TypeScript, React, Tailwind CSS, Supabase, Clerk, PostgreSQL, OpenAI SDK, Python, MediaPipe, OpenCV, Recharts, Zustand, Git, Vercel, Prompt Engineering, Sales, and Client Communication.";
  }

  if (matches(q, ["internship", "open", "available", "hire", "freelance", "role", "job"])) {
    return "Yes. Hassan is available for internships, junior developer opportunities, freelance web builds, and AI product collaborations.";
  }

  if (matches(q, ["contact", "email", "github", "linkedin", "reach"])) {
    return "You can contact Hassan by email at hassann21610@gmail.com. GitHub: https://github.com/Hassan21610. LinkedIn: https://www.linkedin.com/in/hassan-khan-36b5a4318";
  }

  if (matches(q, ["study", "studying", "education", "degree", "college", "university"])) {
    return "Hassan is studying BSc (Hons) in Computer Science at Liverpool John Moores University via Westford University College, 2024-2027. He also completed Grade 12 at Superior College, 2021-2022.";
  }

  if (matches(q, ["where", "based", "location", "sharjah", "uae"])) {
    return "Hassan Khan is based in Sharjah, UAE.";
  }

  if (matches(q, ["who", "about", "hassan"])) {
    return "Hassan Khan is a Computer Science student based in Sharjah, UAE. He builds AI-powered SaaS products, full-stack web apps, prompt engineering workflows, and practical automation systems.";
  }

  return fallback;
}

function matches(input: string, keywords: string[]) {
  return keywords.some((keyword) => input.includes(keyword));
}
