"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BlogAiSource, chatWithBlogAi } from "@/lib/api";
import { MarkdownRenderer } from "./ui/MarkdownRenderer";
import {
  FiChevronDown,
  FiChevronUp,
  FiCpu,
  FiDatabase,
  FiMaximize2,
  FiMinimize2,
  FiRotateCcw,
  FiSend,
  FiX,
  FiZap,
} from "react-icons/fi";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  content: string;
  intent?: string;
  used_cross_blog?: boolean;
  sources?: BlogAiSource[];
  follow_ups?: string[];
  error?: boolean;
}

const STARTER_PROMPTS = [
  "TL;DR in 3 bullets",
  "Explain the code examples",
  "Common mistakes to avoid?",
  "3 quick interview questions",
];

export const BlogAIChatbot: React.FC<{
  slug: string;
  postTitle: string;
  externalOpenTrigger?: number;
}> = ({ slug, postTitle, externalOpenTrigger = 0 }) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<"concise" | "detailed">("concise");
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (externalOpenTrigger > 0) setOpen(true);
  }, [externalOpenTrigger]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || thinking) return;

    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const historyPayload = messages
      .filter((m) => !m.error)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userTurn]);
    setInput("");
    setThinking(true);

    try {
      const res = await chatWithBlogAi({
        slug,
        post_title: postTitle,
        question: trimmed,
        mode,
        history: historyPayload,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: res.answer,
          intent: res.intent,
          used_cross_blog: res.used_cross_blog,
          sources: res.sources,
          follow_ups: res.follow_ups,
        },
      ]);
    } catch (err) {
      const errMsg =
        err instanceof Error
          ? err.message
          : "AI assistant is temporarily unavailable.";
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: errMsg,
          error: true,
        },
      ]);
    } finally {
      setThinking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <>
      {/* Sleek Compact Inline Callout Card */}
      <div className="mt-10 rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/[0.08] via-teal-500/[0.05] to-lime-500/[0.07] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md">
            <FiCpu className="h-4 w-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                Have questions on this article?
              </h3>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                LangGraph · Qdrant
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-white/60">
              Get crisp, cited answers or code walkthroughs from Rezi&apos;s AI.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-md hover:opacity-95 active:scale-95 transition-all"
        >
          <FiZap className="h-3.5 w-3.5" />
          Ask AI
        </button>
      </div>

      {/* Floating Launcher Pill */}
      {!open && (
        <motion.button
          type="button"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          aria-label="Open AI Blog Assistant"
          className="fixed bottom-5 right-5 z-[5200] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_36px_rgba(16,185,129,0.42)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-300 opacity-85" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-300" />
          </span>
          <FiCpu className="h-4 w-4" />
          <span>Ask AI</span>
        </motion.button>
      )}

      {/* Compact Floating Pop-up Chat Widget (Expandable!) */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label="Blog AI Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={`fixed z-[7600] flex flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#07120e]/95 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.35)] dark:shadow-[0_24px_90px_rgba(0,0,0,0.85)] transition-[width,height] duration-300 ${
              expanded
                ? "bottom-4 right-4 left-4 sm:left-auto sm:w-[540px] h-[82vh] max-h-[760px]"
                : "bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] h-[510px] max-h-[74vh]"
            }`}
          >
            {/* Compact Widget Header */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white">
                  <FiCpu className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white truncate">
                    Ask Rezi&apos;s AI
                  </h2>
                  <p className="font-mono text-[9.5px] text-slate-500 dark:text-white/45 truncate">
                    LangGraph · Qdrant RAG
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* Quick / Deep Answer Length Switch */}
                <div
                  role="group"
                  aria-label="Response depth"
                  className="inline-flex items-center rounded-full border border-slate-200 dark:border-white/12 bg-slate-100 dark:bg-white/[0.04] p-0.5 text-[10px] font-mono"
                >
                  <button
                    type="button"
                    onClick={() => setMode("concise")}
                    className={`rounded-full px-2 py-0.5 transition-colors ${
                      mode === "concise"
                        ? "bg-emerald-600 text-white font-semibold"
                        : "text-slate-500 dark:text-white/55 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Quick
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("detailed")}
                    className={`rounded-full px-2 py-0.5 transition-colors ${
                      mode === "detailed"
                        ? "bg-emerald-600 text-white font-semibold"
                        : "text-slate-500 dark:text-white/55 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Deep
                  </button>
                </div>

                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setMessages([])}
                    title="Reset chat"
                    aria-label="Reset chat"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-500 dark:text-white/55 hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    <FiRotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  title={expanded ? "Compact view" : "Expand view"}
                  aria-label={expanded ? "Compact view" : "Expand view"}
                  className="hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-500 dark:text-white/55 hover:bg-slate-100 dark:hover:bg-white/10"
                >
                  {expanded ? (
                    <FiMinimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <FiMaximize2 className="h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close AI Assistant"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-500 dark:text-white/60 hover:bg-slate-100 dark:hover:bg-white/10"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3"
            >
              {messages.length === 0 && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.03] p-3.5">
                    <p className="text-[11px] text-slate-600 dark:text-white/70 leading-relaxed">
                      Ask anything about{" "}
                      <strong className="text-slate-900 dark:text-white">
                        {postTitle}
                      </strong>{" "}
                      in EN, KA, or ES. Defaults to crisp <strong>Quick</strong>{" "}
                      answers—toggle <strong>Deep</strong> anytime.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendQuestion(prompt)}
                        className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-3 py-2 text-left text-[11px] font-medium text-slate-700 dark:text-white/80 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => {
                const isUser = msg.role === "user";
                const sourcesOpen = Boolean(expandedSources[msg.id]);

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 ${
                        isUser
                          ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs sm:text-[13px]"
                          : msg.error
                          ? "border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs"
                          : "border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-obsidian-100 text-slate-800 dark:text-white/90"
                      }`}
                    >
                      {isUser || msg.error ? (
                        <p className="whitespace-pre-wrap leading-relaxed">
                          {msg.content}
                        </p>
                      ) : (
                        <MarkdownRenderer content={msg.content} compact />
                      )}
                    </div>

                    {/* Compact Qdrant Sources Accordion */}
                    {!isUser && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-1.5 w-full max-w-[92%]">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSources((prev) => ({
                              ...prev,
                              [msg.id]: !prev[msg.id],
                            }))
                          }
                          className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-500 dark:text-white/45 hover:text-emerald-600 dark:hover:text-emerald-300"
                        >
                          <FiDatabase className="h-3 w-3 text-teal-500" />
                          <span>
                            {msg.sources.length} vector sources
                            {msg.used_cross_blog ? " · cross-blog" : ""}
                          </span>
                          {sourcesOpen ? (
                            <FiChevronUp className="h-3 w-3" />
                          ) : (
                            <FiChevronDown className="h-3 w-3" />
                          )}
                        </button>

                        {sourcesOpen && (
                          <div className="mt-1.5 space-y-1">
                            {msg.sources.map((src, i) => (
                              <div
                                key={`${msg.id}-src-${i}`}
                                className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] px-2.5 py-2 text-[10.5px]"
                              >
                                <div className="flex items-center justify-between gap-2 font-mono">
                                  <Link
                                    href={`/blog/${src.slug}`}
                                    onClick={() => setOpen(false)}
                                    className="font-semibold text-emerald-700 dark:text-emerald-300 truncate hover:underline"
                                  >
                                    {src.section || src.title}
                                  </Link>
                                  <span className="shrink-0 text-teal-600 dark:text-teal-400">
                                    {Math.round(src.score * 100)}%
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Compact Follow-up Chips */}
                    {!isUser && msg.follow_ups && msg.follow_ups.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1 max-w-[92%]">
                        {msg.follow_ups.slice(0, 2).map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => sendQuestion(q)}
                            className="rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-2.5 py-1 text-[10.5px] text-emerald-700 dark:text-emerald-200 hover:bg-emerald-500/15 transition-colors text-left"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {thinking && (
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-ping" />
                  <span>Searching Qdrant...</span>
                </div>
              )}
            </div>

            {/* Compact Input */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-slate-200 dark:border-white/10 p-3 bg-white dark:bg-[#07120e]"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={thinking}
                  placeholder="Ask a quick question..."
                  className="flex-1 rounded-full border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-obsidian-100 px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={thinking || !input.trim()}
                  aria-label="Send question"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md hover:opacity-95 disabled:opacity-45 transition-opacity"
                >
                  <FiSend className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
