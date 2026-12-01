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
  "Summarize the key takeaways from this article",
  "Walk me through the code examples step by step",
  "What production mistakes should I avoid here?",
  "Quiz me with 3 senior interview questions on this post",
];

export const BlogAIChatbot: React.FC<{
  slug: string;
  postTitle: string;
}> = ({ slug, postTitle }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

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
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userTurn]);
    setInput("");
    setThinking(true);

    try {
      const res = await chatWithBlogAi({
        slug,
        post_title: postTitle,
        question: trimmed,
        history: historyPayload,
      });

      const assistantTurn: ChatTurn = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: res.answer,
        intent: res.intent,
        used_cross_blog: res.used_cross_blog,
        sources: res.sources,
        follow_ups: res.follow_ups,
      };
      setMessages((prev) => [...prev, assistantTurn]);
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
      {/* Inline Compact Callout Card inside Article */}
      <div className="mt-8 rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 via-cyan-500/5 to-emerald-500/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-600 text-white shadow-lg">
            <FiCpu className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Ask AI About This Article
              </h3>
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] text-violet-700 dark:text-violet-300">
                LangGraph · Qdrant RAG
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-white/65">
              Ask questions, request code walkthroughs, or quiz yourself—powered
              by semantic vector search over Rezi&apos;s knowledge base.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg hover:opacity-95 active:scale-95 transition-all"
        >
          <FiZap className="h-4 w-4" />
          Open AI Assistant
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
          className="fixed bottom-5 right-5 z-[5200] inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_36px_rgba(124,58,237,0.45)]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-80" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-300" />
          </span>
          <FiCpu className="h-4 w-4" />
          <span className="hidden sm:inline">Ask AI</span>
        </motion.button>
      )}

      {/* Slide-Over AI Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Blog AI Assistant"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[7600] flex justify-end bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col border-l border-slate-200 dark:border-white/12 bg-white dark:bg-[#080914] shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 px-5 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-600 text-white">
                    <FiCpu className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                      Rezi&apos;s AI Knowledge Guide
                    </h2>
                    <p className="font-mono text-[10px] text-slate-500 dark:text-white/50 truncate">
                      LangChain · LangGraph · Qdrant Vector DB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close AI Assistant"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 text-slate-600 dark:text-white/75 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>

              {/* Messages Feed */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-4"
              >
                {messages.length === 0 && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-4">
                      <p className="text-xs font-mono text-violet-600 dark:text-violet-300 uppercase tracking-wider">
                        Scoped to Current Article
                      </p>
                      <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                        {postTitle}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-white/65 leading-relaxed">
                        Ask anything in English, Georgian, or Spanish. My
                        LangGraph workflow rewrites your query, searches Qdrant
                        vectors, and expands across Rezi&apos;s full blog when
                        helpful.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Try asking:
                      </p>
                      {STARTER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendQuestion(prompt)}
                          className="w-full text-left rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-3.5 py-2.5 text-xs text-slate-700 dark:text-white/85 hover:border-violet-500/50 hover:bg-violet-500/5 transition-colors"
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
                        className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm ${
                          isUser
                            ? "bg-gradient-to-r from-violet-600 to-cyan-600 text-white"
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
                          <div className="text-xs sm:text-sm [&>div>p]:my-2 [&>div>p]:text-xs sm:[&>div>p]:text-sm">
                            <MarkdownRenderer content={msg.content} />
                          </div>
                        )}
                      </div>

                      {/* Retrieved Qdrant Vector Sources Accordion */}
                      {!isUser && msg.sources && msg.sources.length > 0 && (
                        <div className="mt-2 w-full max-w-[92%]">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSources((prev) => ({
                                ...prev,
                                [msg.id]: !prev[msg.id],
                              }))
                            }
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-500 dark:text-white/50 hover:text-violet-600 dark:hover:text-violet-300"
                          >
                            <FiDatabase className="h-3 w-3 text-cyan-500" />
                            <span>
                              {msg.sources.length} Qdrant chunks
                              {msg.used_cross_blog ? " (cross-blog)" : ""}
                              {msg.intent ? ` · ${msg.intent}` : ""}
                            </span>
                            {sourcesOpen ? (
                              <FiChevronUp className="h-3 w-3" />
                            ) : (
                              <FiChevronDown className="h-3 w-3" />
                            )}
                          </button>

                          {sourcesOpen && (
                            <div className="mt-2 space-y-1.5">
                              {msg.sources.map((src, i) => (
                                <div
                                  key={`${msg.id}-src-${i}`}
                                  className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.025] p-2.5 text-[11px]"
                                >
                                  <div className="flex items-center justify-between gap-2 font-mono">
                                    <Link
                                      href={`/blog/${src.slug}`}
                                      onClick={() => setOpen(false)}
                                      className="font-semibold text-violet-700 dark:text-violet-300 truncate hover:underline"
                                    >
                                      {src.section || src.title}
                                    </Link>
                                    <span className="shrink-0 text-emerald-600 dark:text-emerald-400">
                                      {Math.round(src.score * 100)}%
                                    </span>
                                  </div>
                                  <p className="mt-1 text-slate-500 dark:text-white/55 line-clamp-2">
                                    {src.snippet}...
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Smart LangGraph Follow-up Chips */}
                      {!isUser &&
                        msg.follow_ups &&
                        msg.follow_ups.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[92%]">
                            {msg.follow_ups.map((q) => (
                              <button
                                key={q}
                                type="button"
                                onClick={() => sendQuestion(q)}
                                className="rounded-full border border-violet-500/30 bg-violet-500/8 px-3 py-1 text-[11px] text-violet-700 dark:text-violet-200 hover:bg-violet-500/15 transition-colors text-left"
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
                  <div className="flex items-center gap-2.5 rounded-2xl border border-violet-500/25 bg-violet-500/10 px-4 py-3 text-xs font-mono text-violet-700 dark:text-violet-200 w-fit">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>LangGraph querying Qdrant vectors...</span>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-slate-200 dark:border-white/10 p-3.5 sm:p-4 bg-white dark:bg-[#080914]"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={thinking}
                    placeholder="Ask anything about this post..."
                    className="flex-1 rounded-full border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-obsidian-100 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="submit"
                    disabled={thinking || !input.trim()}
                    aria-label="Send question"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-md hover:opacity-95 disabled:opacity-45 transition-opacity"
                  >
                    <FiSend className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
