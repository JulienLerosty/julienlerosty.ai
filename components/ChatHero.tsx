"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { clsx } from "clsx";
import { Glass } from "@/components/ui/Glass";
import { Button } from "@/components/ui/Button";

type Message = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "Tell me about your trading bots",
  "Show me your agent infrastructure",
  "What would you do at our company?",
  "What's your strongest AI engineering skill?",
];

// QA S1: the chat used to auto-scroll on EVERY message update, which fought
// the user for the whole stream (wheel scroll was overridden / scrolled the
// page; a scroll-up only held once tokens stopped). Sticky-follow: only
// auto-scroll when the user is already near the bottom. Scrolling up during
// a stream now sticks; returning to the bottom resumes following.
const STICK_THRESHOLD_PX = 80;

export function ChatHero() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [showJump, setShowJump] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef(true);
  const abortRef = useRef<AbortController | null>(null);

  const handleScroll = useCallback(() => {
    const el = streamRef.current;
    if (!el) return;
    stickRef.current =
      el.scrollHeight - el.scrollTop - el.clientHeight < STICK_THRESHOLD_PX;
    // Design mock A: when the user has scrolled up, offer an explicit
    // "scroll to latest" button instead of silently fighting them.
    setShowJump(!stickRef.current);
  }, []);

  const jumpToLatest = useCallback(() => {
    const el = streamRef.current;
    if (!el) return;
    stickRef.current = true;
    setShowJump(false);
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = streamRef.current;
    if (el && stickRef.current) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages]);

  // QA B13: there was no way to stop a stream — the input and Send stayed
  // disabled until the answer finished (or stalled). Stop aborts the fetch.
  function stop() {
    abortRef.current?.abort();
  }

  async function send(content: string) {
    const trimmed = content.trim();
    if (!trimmed || streaming) return;
    setError(null);
    stickRef.current = true;

    const userMsg: Message = { role: "user", content: trimmed };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setStreaming(true);

    let assistant = "";
    setMessages([...next, { role: "assistant", content: "" }]);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
        signal: controller.signal,
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
        throw new Error(String(errBody.error || `HTTP ${res.status}`));
      }
      const reader = res.body?.getReader();
      if (!reader) throw new Error("no_stream_body");
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        // SSE events are separated by \n\n. Process each complete event in buffer.
        let idx;
        while ((idx = buffer.indexOf("\n\n")) !== -1) {
          const event = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 2);
          if (!event.startsWith("data: ")) continue;
          const payload = event.slice(6);
          if (payload === "[DONE]") continue;
          try {
            const parsed = JSON.parse(payload);
            if (parsed.delta) {
              assistant += parsed.delta;
              setMessages([...next, { role: "assistant", content: assistant }]);
            } else if (parsed.error) {
              throw new Error(String(parsed.error));
            }
          } catch (e) {
            // Malformed JSON in a single event — log but don't kill the stream
            console.warn("chat parse warn", e);
          }
        }
      }
    } catch (err) {
      if (controller.signal.aborted) {
        // User pressed Stop: keep whatever arrived, don't show an error.
        setMessages([
          ...next,
          { role: "assistant", content: assistant || "_(stopped)_" },
        ]);
      } else {
        const msg = err instanceof Error ? err.message : String(err);
        setError(msg);
        setMessages([
          ...next,
          { role: "assistant", content: "The agent isn't responding right now. Try again in a moment." },
        ]);
      }
    } finally {
      setStreaming(false);
      abortRef.current = null;
      inputRef.current?.focus();
    }
  }

  return (
    <Glass className="p-6 max-w-3xl mx-auto w-full">
      {/* Design mock A: a header row inside the panel. The status shows the
          chat's real state (streaming or idle), never a fixed "online" badge. */}
      <div className="flex items-start justify-between gap-4 pb-3 mb-4 border-b border-glass-borderSubtle">
        <div className="text-xs text-fg-muted terminal-prompt">
          ask me about my trading bots, agent infrastructure, or how I&apos;d build at your company...
        </div>
        <div
          role="status"
          aria-live="polite"
          className="shrink-0 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-fg-muted"
        >
          <span
            aria-hidden="true"
            className={clsx(
              "inline-block w-1.5 h-1.5 rounded-full",
              streaming ? "bg-accent-green animate-pulse" : "bg-fg-subtle"
            )}
          />
          {streaming ? "streaming" : "idle"}
        </div>
      </div>

      <div
        ref={streamRef}
        onScroll={handleScroll}
        className="min-h-[200px] max-h-[420px] overflow-y-auto space-y-4 mb-4 pr-2"
      >
        {messages.length === 0 && (
          <div className="text-fg-muted text-sm">
            <span className="text-accent-green">julien.lerosty</span> is online.
            <span className="motion-cursor inline-block w-2 h-4 bg-accent-green ml-1 align-middle" />
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i}>
            <div className="text-xs text-fg-muted mb-1">
              {m.role === "user" ? "you" : "julien.lerosty"}
            </div>
            {m.role === "assistant" ? (
              <div className="markdown-body text-sm">
                {/* QA M1: remark-gfm so tables render as tables instead of raw pipes */}
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
              </div>
            ) : (
              <div className="text-sm whitespace-pre-wrap leading-relaxed">{m.content}</div>
            )}
          </div>
        ))}
      </div>

      {messages.length === 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {STARTERS.map((s) => (
            <Button
              key={s}
              variant="ghost"
              onClick={() => send(s)}
              disabled={streaming}
              type="button"
            >
              {s}
            </Button>
          ))}
        </div>
      )}

      {showJump && messages.length > 0 && (
        <div className="flex justify-end mb-3">
          <Button type="button" variant="ghost" onClick={jumpToLatest}>
            ↓ scroll to latest
          </Button>
        </div>
      )}

      {error && (
        <div className="text-xs text-accent-err mb-3">error: {error}</div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 items-center"
      >
        <span className="text-accent-green text-sm">&gt;</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={streaming ? "draft your next question…" : "type a question"}
          className="flex-1 bg-transparent border-b border-glass-border focus:border-accent-green outline-none px-1 py-2 text-sm font-mono disabled:opacity-50"
          aria-label="chat input"
        />
        {streaming ? (
          <Button type="button" onClick={stop}>
            stop
          </Button>
        ) : (
          <Button type="submit" disabled={!input.trim()}>
            send
          </Button>
        )}
      </form>

      {messages.length === 0 && !input.trim() && !streaming && (
        <div className="text-[10px] text-fg-subtle mt-2 ml-3">
          type a question or pick a starter above
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-glass-borderSubtle text-xs text-fg-muted">
        <span className="terminal-prompt">working on something hard? </span>
        <a href="/work" className="text-accent-green hover:opacity-80 transition-opacity">
          book a 30-min call →
        </a>
      </div>
    </Glass>
  );
}
