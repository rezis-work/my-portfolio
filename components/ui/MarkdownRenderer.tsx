"use client";
import React, { useState } from "react";
import { FiCheck, FiCopy, FiHash } from "react-icons/fi";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

function stripInlineMarkdown(raw: string): string {
  return raw
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/~~([^~]+)~~/g, "$1")
    .trim();
}

export function slugifyHeading(text: string): string {
  return stripInlineMarkdown(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function createSlugTracker() {
  const seen = new Map<string, number>();
  return (rawText: string): string => {
    const base = slugifyHeading(rawText) || "section";
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };
}

export function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const headings: TocHeading[] = [];
  const nextSlug = createSlugTracker();
  let inFence = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    if (trimmed.startsWith("## ") && !trimmed.startsWith("### ")) {
      const raw = trimmed.slice(3).trim();
      headings.push({
        id: nextSlug(raw),
        text: stripInlineMarkdown(raw),
        level: 2,
      });
    } else if (trimmed.startsWith("### ")) {
      const raw = trimmed.slice(4).trim();
      headings.push({
        id: nextSlug(raw),
        text: stripInlineMarkdown(raw),
        level: 3,
      });
    }
  }

  return headings;
}

/* ── Lightweight Token Syntax Highlighter (Zero Dependencies) ── */

function highlightHtmlLine(line: string): React.ReactNode[] {
  // Match HTML comments, tags (<tag ...>), or plain text
  const tokenRegex = /(<!--[\s\S]*?-->|<\/?[a-zA-Z][\w:-]*[^>]*>)/g;
  const segments = line.split(tokenRegex);

  return segments.map((seg, idx) => {
    if (!seg) return null;
    if (seg.startsWith("<!--")) {
      return (
        <span key={idx} className="text-slate-500 italic">
          {seg}
        </span>
      );
    }
    if (seg.startsWith("<")) {
      const tagMatch = seg.match(/^(<\/?)([a-zA-Z][\w:-]*)([\s\S]*?)(\/?>)$/);
      if (!tagMatch) {
        return (
          <span key={idx} className="text-cyan-300">
            {seg}
          </span>
        );
      }
      const [, openBracket, tagName, attrs, closeBracket] = tagMatch;
      const attrParts = attrs.split(
        /(\s+[a-zA-Z_:][\w:.-]*\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)|\s+[a-zA-Z_:][\w:.-]+)/g
      );

      return (
        <React.Fragment key={idx}>
          <span className="text-slate-500">{openBracket}</span>
          <span className="text-rose-400">{tagName}</span>
          {attrParts.map((part, aIdx) => {
            const eqMatch = part.match(
              /^(\s+)([a-zA-Z_:][\w:.-]*)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)$/
            );
            if (eqMatch) {
              return (
                <React.Fragment key={aIdx}>
                  {eqMatch[1]}
                  <span className="text-amber-300">{eqMatch[2]}</span>
                  <span className="text-slate-400">{eqMatch[3]}</span>
                  <span className="text-emerald-300">{eqMatch[4]}</span>
                </React.Fragment>
              );
            }
            const boolAttr = part.match(/^(\s+)([a-zA-Z_:][\w:.-]+)$/);
            if (boolAttr) {
              return (
                <React.Fragment key={aIdx}>
                  {boolAttr[1]}
                  <span className="text-amber-300">{boolAttr[2]}</span>
                </React.Fragment>
              );
            }
            return <React.Fragment key={aIdx}>{part}</React.Fragment>;
          })}
          <span className="text-slate-500">{closeBracket}</span>
        </React.Fragment>
      );
    }
    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

const CODE_KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "function",
  "return",
  "import",
  "export",
  "from",
  "default",
  "async",
  "await",
  "type",
  "interface",
  "class",
  "extends",
  "implements",
  "new",
  "if",
  "else",
  "for",
  "while",
  "switch",
  "case",
  "break",
  "continue",
  "try",
  "catch",
  "finally",
  "throw",
  "typeof",
  "keyof",
  "as",
  "in",
  "of",
  // Rust
  "fn",
  "pub",
  "mod",
  "use",
  "struct",
  "enum",
  "impl",
  "trait",
  "match",
  "mut",
  "ref",
  "move",
  "where",
  "crate",
  "self",
  "Self",
  // Python / SQL / Bash
  "def",
  "None",
  "True",
  "False",
  "true",
  "false",
  "null",
  "undefined",
  "SELECT",
  "FROM",
  "WHERE",
  "INSERT",
  "INTO",
  "UPDATE",
  "CREATE",
  "TABLE",
  "INDEX",
  "ORDER",
  "BY",
  "LIMIT",
]);

function highlightCodeLine(line: string, lang: string): React.ReactNode[] {
  const normalized = lang.toLowerCase();
  if (["html", "xml", "svg"].includes(normalized)) {
    return highlightHtmlLine(line);
  }

  // Split comments, strings, numbers, words
  const tokenRegex =
    /(\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][\w]*\b)/g;
  const tokens = line.split(tokenRegex);

  return tokens.map((tok, idx) => {
    if (!tok) return null;
    if (
      tok.startsWith("//") ||
      (tok.startsWith("#") &&
        ["py", "python", "bash", "sh", "zsh", "yaml", "yml", "toml"].includes(
          normalized
        ))
    ) {
      return (
        <span key={idx} className="text-slate-500 italic">
          {tok}
        </span>
      );
    }
    if (
      (tok.startsWith('"') && tok.endsWith('"')) ||
      (tok.startsWith("'") && tok.endsWith("'")) ||
      (tok.startsWith("`") && tok.endsWith("`"))
    ) {
      return (
        <span key={idx} className="text-emerald-300">
          {tok}
        </span>
      );
    }
    if (/^\d+(?:\.\d+)?$/.test(tok)) {
      return (
        <span key={idx} className="text-amber-300">
          {tok}
        </span>
      );
    }
    if (CODE_KEYWORDS.has(tok)) {
      return (
        <span key={idx} className="text-lime-300 font-medium">
          {tok}
        </span>
      );
    }
    if (/^[A-Z][A-Za-z0-9_]*$/.test(tok)) {
      return (
        <span key={idx} className="text-cyan-300">
          {tok}
        </span>
      );
    }
    return <React.Fragment key={idx}>{tok}</React.Fragment>;
  });
}

const CodeBlock: React.FC<{
  lang: string;
  code: string;
  compact?: boolean;
}> = ({ lang, code, compact = false }) => {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const lines = code.split("\n");
  const showLineNumbers = !compact && lines.length > 2;

  return (
    <div
      className={`${
        compact ? "my-2.5 rounded-xl" : "my-6 rounded-2xl"
      } overflow-hidden border border-emerald-950/90 bg-[#060f0c] shadow-[0_14px_40px_rgba(0,0,0,0.24)]`}
    >
      <div
        className={`flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] ${
          compact ? "px-3 py-1.5" : "px-4 py-2.5"
        } text-[11px] font-mono text-white/55`}
      >
        <div className="flex items-center gap-2.5">
          {!compact && (
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
            </span>
          )}
          <span className="uppercase tracking-wider text-cyan-300/90 text-[10px] font-semibold">
            {lang || "code"}
          </span>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[10.5px] hover:bg-white/10 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <FiCheck className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <FiCopy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre
        className={`overflow-x-auto ${
          compact ? "p-3 text-[11.5px]" : "p-4 sm:p-5 text-xs sm:text-[13px]"
        } font-mono leading-relaxed text-slate-200`}
      >
        <code>
          {lines.map((line, i) => (
            <div key={i} className="table-row">
              {showLineNumbers && (
                <span className="table-cell select-none pr-4 text-right text-[11px] text-white/25 w-8">
                  {i + 1}
                </span>
              )}
              <span className="table-cell whitespace-pre">
                {line ? highlightCodeLine(line, lang) : " "}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
};

/* ── Inline Markdown Parser (Code, Links, Bold, Italic, Strikethrough) ── */

function renderInline(text: string): React.ReactNode[] {
  const tokenRegex =
    /(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|~~[^~]+~~|\*(?!\s)[^*]+(?<!\s)\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[0.86em] text-emerald-700 dark:text-emerald-300 break-words"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("[") && part.includes("](") && part.endsWith(")")) {
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const label = m[1];
        const href = m[2].trim();
        const isSafe =
          href.startsWith("https://") ||
          href.startsWith("http://") ||
          href.startsWith("/") ||
          href.startsWith("#");
        if (isSafe) {
          const isExternal = href.startsWith("http");
          return (
            <a
              key={i}
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="font-medium text-emerald-700 dark:text-teal-300 underline decoration-emerald-500/40 underline-offset-4 hover:decoration-emerald-500 transition-colors"
            >
              {renderInline(label)}
            </a>
          );
        }
      }
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-slate-950 dark:text-white">
          {renderInline(part.slice(2, -2))}
        </strong>
      );
    }

    if (part.startsWith("~~") && part.endsWith("~~")) {
      return (
        <del key={i} className="opacity-65 line-through">
          {renderInline(part.slice(2, -2))}
        </del>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i} className="italic text-slate-800 dark:text-slate-200">
          {renderInline(part.slice(1, -1))}
        </em>
      );
    }

    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function parseTableCells(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

export const MarkdownRenderer: React.FC<{
  content: string;
  skipLeadingH1?: boolean;
  compact?: boolean;
}> = ({ content, skipLeadingH1 = false, compact = false }) => {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  const nextSlug = createSlugTracker();

  let i = 0;
  let seenNonEmpty = false;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Optionally skip a duplicate leading # H1 when the article header already renders post.title
    if (!seenNonEmpty && skipLeadingH1 && trimmed.startsWith("# ") && !trimmed.startsWith("## ")) {
      seenNonEmpty = true;
      i++;
      continue;
    }
    seenNonEmpty = true;

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push(
        <CodeBlock
          key={`code-${i}`}
          lang={lang}
          code={codeLines.join("\n")}
          compact={compact}
        />
      );
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(
        <hr
          key={`hr-${i}`}
          className={`${
            compact ? "my-3" : "my-9"
          } h-px border-0 bg-gradient-to-r from-transparent via-slate-300 dark:via-white/15 to-transparent`}
        />
      );
      i++;
      continue;
    }

    // Headings
    if (trimmed.startsWith("# ") && !trimmed.startsWith("## ")) {
      blocks.push(
        <h1
          key={`h1-${i}`}
          className={
            compact
              ? "mt-3 mb-1.5 font-display text-sm font-bold text-slate-950 dark:text-white"
              : "mt-9 mb-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white"
          }
        >
          {renderInline(trimmed.slice(2))}
        </h1>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("## ") && !trimmed.startsWith("### ")) {
      const raw = trimmed.slice(3).trim();
      const id = nextSlug(raw);
      blocks.push(
        <h2
          key={`h2-${i}`}
          id={compact ? undefined : id}
          className={
            compact
              ? "mt-3 mb-1.5 font-display text-[13px] font-bold text-slate-950 dark:text-white"
              : "group scroll-mt-24 mt-10 mb-4 pb-2.5 border-b border-slate-200 dark:border-white/[0.08] font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white flex items-center gap-2"
          }
        >
          <span>{renderInline(raw)}</span>
          {!compact && (
            <a
              href={`#${id}`}
              aria-label={`Link to ${stripInlineMarkdown(raw)}`}
              className="opacity-0 group-hover:opacity-100 text-emerald-500 transition-opacity"
            >
              <FiHash className="h-4 w-4" />
            </a>
          )}
        </h2>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("### ") && !trimmed.startsWith("#### ")) {
      const raw = trimmed.slice(4).trim();
      const id = nextSlug(raw);
      blocks.push(
        <h3
          key={`h3-${i}`}
          id={compact ? undefined : id}
          className={
            compact
              ? "mt-2.5 mb-1 font-display text-xs font-semibold text-slate-900 dark:text-white"
              : "group scroll-mt-24 mt-7 mb-2.5 font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white flex items-center gap-1.5"
          }
        >
          <span>{renderInline(raw)}</span>
          {!compact && (
            <a
              href={`#${id}`}
              aria-label={`Link to ${stripInlineMarkdown(raw)}`}
              className="opacity-0 group-hover:opacity-100 text-cyan-500 transition-opacity"
            >
              <FiHash className="h-3.5 w-3.5" />
            </a>
          )}
        </h3>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("#### ")) {
      blocks.push(
        <h4
          key={`h4-${i}`}
          className={
            compact
              ? "mt-2 mb-1 font-display text-xs font-semibold text-slate-900 dark:text-white"
              : "mt-5 mb-2 font-display text-base font-semibold text-slate-900 dark:text-white"
          }
        >
          {renderInline(trimmed.slice(5))}
        </h4>
      );
      i++;
      continue;
    }

    // Markdown table (| a | b | followed by | --- | --- |)
    if (
      trimmed.includes("|") &&
      i + 1 < lines.length &&
      /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])
    ) {
      const headers = parseTableCells(trimmed);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|") && lines[i].trim() !== "") {
        rows.push(parseTableCells(lines[i]));
        i++;
      }
      blocks.push(
        <div
          key={`tbl-${i}`}
          className={`${
            compact ? "my-2.5" : "my-6"
          } overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10`}
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04]">
                {headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className={`${
                      compact ? "px-2.5 py-1.5 text-[11px]" : "px-4 py-2.5 text-xs"
                    } font-mono uppercase tracking-wider font-semibold text-slate-700 dark:text-white/80`}
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                >
                  {headers.map((_, cIdx) => (
                    <td
                      key={cIdx}
                      className={`${
                        compact ? "px-2.5 py-1.5 text-[11.5px]" : "px-4 py-2.5 text-sm"
                      } text-slate-700 dark:text-white/80`}
                    >
                      {renderInline(row[cIdx] || "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Blockquote callout (merge consecutive > lines)
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className={
            compact
              ? "my-2.5 rounded-r-xl border-l-2 border-emerald-500 bg-emerald-500/[0.06] px-3 py-2 text-xs text-slate-700 dark:text-slate-200 leading-relaxed"
              : "my-6 rounded-2xl border border-emerald-500/20 border-l-4 border-l-emerald-500 bg-gradient-to-r from-emerald-500/[0.08] via-teal-500/[0.04] to-transparent px-5 py-4 text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed"
          }
        >
          {quoteLines.map((ql, qIdx) =>
            ql ? (
              <p key={qIdx} className={qIdx > 0 ? "mt-2" : ""}>
                {renderInline(ql)}
              </p>
            ) : null
          )}
        </blockquote>
      );
      continue;
    }

    // Ordered list (1. 2. 3.)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className={
            compact
              ? "my-2 space-y-1.5 text-xs sm:text-[13px] text-slate-700 dark:text-white/85 leading-relaxed"
              : "my-5 space-y-3 text-[15px] sm:text-base text-slate-700 dark:text-slate-200/90 leading-[1.75]"
          }
        >
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span
                className={`shrink-0 inline-flex items-center justify-center rounded-full font-mono font-semibold ${
                  compact
                    ? "mt-0.5 h-4 w-4 text-[10px] bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "mt-1 h-6 w-6 text-[11px] bg-emerald-500/12 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300"
                }`}
              >
                {idx + 1}
              </span>
              <span className="flex-1 min-w-0">{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Unordered list (- or *, including checkboxes - [ ] / - [x])
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className={
            compact
              ? "my-2 space-y-1.5 text-xs sm:text-[13px] text-slate-700 dark:text-white/85 leading-relaxed"
              : "my-5 space-y-2.5 text-[15px] sm:text-base text-slate-700 dark:text-slate-200/90 leading-[1.75]"
          }
        >
          {items.map((item, idx) => {
            const checkedMatch = item.match(/^\[(x|X| )\]\s+(.*)$/);
            if (checkedMatch) {
              const isChecked = checkedMatch[1].toLowerCase() === "x";
              return (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className={`mt-1.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                      isChecked
                        ? "border-emerald-500 bg-emerald-500/20 text-emerald-500"
                        : "border-slate-400 dark:border-white/25"
                    }`}
                  >
                    {isChecked ? "✓" : ""}
                  </span>
                  <span className="flex-1 min-w-0">
                    {renderInline(checkedMatch[2])}
                  </span>
                </li>
              );
            }
            return (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`${
                    compact ? "mt-2 h-1.5 w-1.5" : "mt-2.5 h-1.5 w-1.5"
                  } shrink-0 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400`}
                />
                <span className="flex-1 min-w-0">{renderInline(item)}</span>
              </li>
            );
          })}
        </ul>
      );
      continue;
    }

    // Standard paragraph (collect consecutive plain lines)
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }

    blocks.push(
      <p
        key={`p-${i}`}
        className={
          compact
            ? "my-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-white/85"
            : "my-4 text-[15px] sm:text-[16.5px] leading-[1.8] text-slate-700 dark:text-slate-200/90"
        }
      >
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <div className="max-w-none">{blocks}</div>;
};
