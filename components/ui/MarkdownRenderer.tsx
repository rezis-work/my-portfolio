"use client";
import React, { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

const CodeBlock: React.FC<{ lang: string; code: string }> = ({ lang, code }) => {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b0d18]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] font-mono text-white/55">
        <span className="uppercase tracking-wider text-cyan-300">
          {lang || "code"}
        </span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 hover:bg-white/10 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <FiCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <FiCopy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-violet-100">
        <code>{code}</code>
      </pre>
    </div>
  );
};

function renderInline(text: string): React.ReactNode[] {
  // Handle inline `code` and **bold** safely without dangerouslySetInnerHTML
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded-md bg-violet-500/12 px-1.5 py-0.5 font-mono text-[0.9em] text-violet-700 dark:text-violet-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-slate-950 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push(
        <CodeBlock key={`code-${i}`} lang={lang} code={codeLines.join("\n")} />
      );
      i++;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h1
          key={`h1-${i}`}
          className="mt-8 mb-4 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
        >
          {renderInline(line.slice(2))}
        </h1>
      );
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="mt-7 mb-3 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
        >
          {renderInline(line.slice(3))}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="mt-5 mb-2 font-display text-lg font-semibold text-slate-900 dark:text-white"
        >
          {renderInline(line.slice(4))}
        </h3>
      );
      i++;
      continue;
    }

    if (line.startsWith("> ")) {
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-4 border-l-2 border-violet-500 pl-4 italic text-slate-600 dark:text-white/75"
        >
          {renderInline(line.slice(2))}
        </blockquote>
      );
      i++;
      continue;
    }

    // Bullet or numbered lists
    if (/^(\- |\* |\d+\. )/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^(\- |\* |\d+\. )/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^(\- |\* |\d+\. )/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-4 space-y-2 pl-5 list-disc text-slate-700 dark:text-white/80 leading-relaxed"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (!line.trim()) {
      i++;
      continue;
    }

    blocks.push(
      <p
        key={`p-${i}`}
        className="my-3.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-white/80"
      >
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return <div className="max-w-none">{blocks}</div>;
};
