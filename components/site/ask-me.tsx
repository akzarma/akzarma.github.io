"use client";

import { useEffect, useRef, useState } from "react";

import { Orb } from "@/components/fx/thinking-orb";
import { ArrowRight, Close } from "@/components/site/icons";
import { profile } from "@/content/profile";

/** Suggestions; four are picked at random each time the panel opens. */
const CHIPS = [
  "Why should we hire you?",
  "What did you build at ngram?",
  "What’s it like being a founding engineer?",
  "How do you work with AI agents?",
  "Which project are you proudest of?",
  "How did you get into programming?",
  "Where does your interest in electronics come from?",
  "Why did you leave environmental engineering?",
  "How long have you been coding?",
  "What’s the Jaipur bus tracker?",
  "Can you work across time zones?",
  "What do you do outside work?",
];

type Message = { role: "user" | "assistant"; text: string; failed?: boolean };

const OFFLINE = `I can’t answer right now. Email me at ${profile.email}.`;
const HEALTH_KEY = "ask-open";

/** Remembers for this tab whether the API is open, so pages don't ask again for a while. */
function rememberHealth(open: boolean) {
  try {
    sessionStorage.setItem(HEALTH_KEY, JSON.stringify({ open, at: Date.now() }));
  } catch {
    // Private mode: ask again next time.
  }
}

function recentHealth(): boolean | null {
  try {
    const cached = JSON.parse(sessionStorage.getItem(HEALTH_KEY) ?? "null");
    return cached && Date.now() - cached.at < 10 * 60_000 ? !!cached.open : null;
  } catch {
    return null;
  }
}

const pick = (n: number) => [...CHIPS].sort(() => Math.random() - 0.5).slice(0, n);

function clientId() {
  try {
    let id = localStorage.getItem("ask-client");
    if (!id) localStorage.setItem("ask-client", (id = crypto.randomUUID()));
    return id;
  } catch {
    return "";
  }
}

/** Links and the email address in an answer, made clickable. */
function Linked({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+[^\s).,!?]|[\w.+-]+@[\w-]+\.[\w.]+[a-z])/gi);
  return parts.map((part, i) => {
    if (/^https?:\/\//i.test(part)) {
      return (
        <a key={i} href={part} target="_blank" rel="noopener" className="underline decoration-line-strong underline-offset-2 hover:decoration-ink">
          {part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
        </a>
      );
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/i.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className="underline decoration-line-strong underline-offset-2 hover:decoration-ink">
          {part}
        </a>
      );
    }
    return part;
  });
}

/**
 * The floating "Ask me anything" bar. It answers from the site's content
 * through a separate API (the akzarma-chat project on Vercel) and stays hidden
 * whenever that API is unavailable or closed for the day.
 */
export function AskMe() {
  const api = profile.chatApi;
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [chips, setChips] = useState(() => CHIPS.slice(0, 4));
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Ask the API whether it is open once the page has settled, unless this tab asked recently.
  useEffect(() => {
    if (!api) return;
    const cached = recentHealth();
    const timer = window.setTimeout(
      () => {
        if (cached !== null) return setAvailable(cached);
        fetch(api, { signal: AbortSignal.timeout(5000) })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            rememberHealth(!!d?.open);
            setAvailable(!!d?.open);
          })
          .catch(() => setAvailable(false));
      },
      cached === null ? 1500 : 0,
    );
    return () => window.clearTimeout(timer);
  }, [api]);

  // On phones, focusing the input would open the keyboard over the suggestions, so focus the panel instead.
  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
    else panel.current?.focus({ preventScroll: true });
  }, [open]);

  // iOS Safari keeps the layout viewport full height while the keyboard is up, so a
  // panel fixed to the bottom would sit under it. Lift it by the height the keyboard covers.
  useEffect(() => {
    const vv = window.visualViewport;
    const el = panel.current;
    if (!open || !vv || !el) return;
    const fit = () => {
      const covered = Math.round(window.innerHeight - vv.height - vv.offsetTop);
      if (covered > 40 && vv.scale < 1.01) {
        el.style.setProperty("--ask-lift", `${covered}px`);
        el.style.setProperty("--ask-room", `${Math.round(vv.height) - 40}px`);
      } else {
        el.style.removeProperty("--ask-lift");
        el.style.removeProperty("--ask-room");
      }
    };
    fit();
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
    return () => {
      vv.removeEventListener("resize", fit);
      vv.removeEventListener("scroll", fit);
    };
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  function show() {
    setChips(pick(4)); // a fresh set of suggestions each time
    setOpen(true);
  }

  function hide() {
    setOpen(false);
    requestAnimationFrame(() => pill.current?.focus());
  }

  async function send(raw: string) {
    const question = raw.replace(/\s+/g, " ").trim().slice(0, 300);
    if (!question || busy || !api) return;
    const history = messages.filter((m) => !m.failed).slice(-6).map(({ role, text: content }) => ({ role, content }));
    setMessages((m) => [...m, { role: "user", text: question }]);
    setText("");
    setBusy(true);
    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "content-type": "application/json", "x-chat-client": clientId() },
        body: JSON.stringify({ question, history }),
        signal: AbortSignal.timeout(30_000),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.answer === "string") {
        setMessages((m) => [...m, { role: "assistant", text: data.answer }]);
      } else {
        setMessages((m) => [...m, { role: "assistant", text: typeof data.error === "string" ? data.error : OFFLINE, failed: true }]);
        if (res.status === 503) rememberHealth(false);
      }
    } catch {
      setMessages((m) => [...m, { role: "assistant", text: OFFLINE, failed: true }]);
    } finally {
      setBusy(false);
    }
  }

  if (!api || !available) return null;

  if (!open) {
    return (
      <button
        ref={pill}
        type="button"
        onClick={show}
        aria-expanded={false}
        aria-controls="ask-me"
        className="ask-in fixed bottom-5 left-1/2 z-40 inline-flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-line bg-[color-mix(in_oklab,var(--elevated)_88%,transparent)] py-2 pl-2.5 pr-4 text-[14px] text-ink shadow-[var(--shadow-3)] backdrop-blur-xl transition-colors hover:border-line-strong"
      >
        <Orb state="breathing" size={20} />
        Ask me anything
      </button>
    );
  }

  return (
    <div
      ref={panel}
      id="ask-me"
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="ask-me-title"
      onKeyDown={(e) => e.key === "Escape" && hide()}
      className="ask-in fixed bottom-[calc(1.25rem+var(--ask-lift,0px))] left-1/2 z-40 flex max-h-[min(36rem,calc(100dvh-7rem),var(--ask-room,100dvh))] w-[min(26rem,calc(100vw-1.5rem))] -translate-x-1/2 flex-col overflow-hidden rounded-[24px] border border-line bg-elevated shadow-[var(--shadow-3)] outline-none"
    >
      <div className="flex items-center gap-2.5 border-b border-line py-2.5 pl-4 pr-2.5">
        <Orb state={busy ? "composing" : "breathing"} size={20} />
        <p id="ask-me-title" className="text-[14.5px] font-medium text-ink">
          Ask me anything
        </p>
        <button type="button" onClick={hide} className="ml-auto grid size-9 place-items-center rounded-full text-ink-2 hover:bg-surface-2 hover:text-ink">
          <Close size={16} />
          <span className="sr-only">Close</span>
        </button>
      </div>

      <div ref={log} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
        {messages.length === 0 && (
          <>
            <p className="text-[14.5px] leading-relaxed text-ink-2">
              Hi, I’m {profile.shortName}. Ask me about my work, my projects or my background.
            </p>
            <div className="flex flex-wrap gap-2">
              {chips.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => send(c)}
                  className="rounded-full border border-line px-3 py-1.5 text-left text-[13px] leading-snug text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
                >
                  {c}
                </button>
              ))}
            </div>
          </>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <p key={i} className="ml-auto w-fit max-w-[85%] rounded-[18px] rounded-br-md bg-ink px-3.5 py-2 text-[14.5px] leading-snug text-paper">
              {m.text}
            </p>
          ) : (
            <p
              key={i}
              className={`w-fit max-w-[92%] rounded-[18px] rounded-bl-md bg-surface px-3.5 py-2 text-[14.5px] leading-relaxed ${m.failed ? "text-ink-3" : "text-ink-2"}`}
            >
              <Linked text={m.text} />
            </p>
          ),
        )}
        {busy && (
          <p className="w-fit rounded-[18px] rounded-bl-md bg-surface px-3.5 py-2 text-[14.5px] text-ink-3">
            <span className="ask-dots" aria-label="Thinking">
              <span />
              <span />
              <span />
            </span>
          </p>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(text);
        }}
        className="flex items-center gap-2 border-t border-line p-2.5"
      >
        <input
          ref={input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={300}
          aria-label="Your question"
          placeholder="Ask about my work, projects or background"
          className="h-10 min-w-0 flex-1 rounded-full border border-line bg-paper px-4 text-[16px] text-ink outline-none placeholder:text-ink-3 focus:border-line-strong"
        />
        <button
          type="submit"
          disabled={busy || !text.trim()}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-opacity disabled:opacity-35"
        >
          <ArrowRight size={16} className="-rotate-90" />
          <span className="sr-only">Send</span>
        </button>
      </form>
      <p className="px-4 pb-2.5 text-[11.5px] text-ink-3">AI answers from this site, so they can be wrong.</p>
    </div>
  );
}
