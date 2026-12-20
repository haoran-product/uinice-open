import * as React from "react"

import { CodeBlock } from "@/components/citron/code-block"
import { cn } from "@/lib/utils"

/**
 * Markdown · Citron Block
 * Zero-dependency React Markdown renderer styled with neo-brutal typography and frames: bold DM Sans
 * headings, 2px underlined links, 2px black-framed paper-alt blockquotes with tight hard shadow,
 * bordered inline code chips, solid 2px horizontal rules, and citron-headed square-cornered 2px tables.
 *   <ChatMessage from="assistant"><Markdown>{reply}</Markdown></ChatMessage>
 */
type Align = "left" | "center" | "right" | null
type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "p"; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "hr" }
  | { type: "quote"; children: Block[] }
  | { type: "list"; ordered: boolean; start: number; items: Block[][] }
  | { type: "table"; align: Align[]; head: string[]; rows: string[][] }

const reFence = /^ {0,3}(`{3,}|~{3,})\s*([\w+#.-]*)/
const reHeading = /^ {0,3}(#{1,6})\s+(.*?)\s*#*\s*$/
const reHr = /^ {0,3}([-*_])(\s*\1){2,}\s*$/
const reQuote = /^ {0,3}>\s?/
const reList = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/
const reTableSep = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/

function splitRow(line: string) {
  let s = line.trim()
  if (s.startsWith("|")) s = s.slice(1)
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1)
  return s.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"))
}

function startsBlock(line: string, next?: string) {
  return (
    reFence.test(line) ||
    reHeading.test(line) ||
    reHr.test(line) ||
    reQuote.test(line) ||
    reList.test(line) ||
    (line.includes("|") && next != null && reTableSep.test(next) && next.includes("-"))
  )
}

function parseBlocks(lines: string[]): Block[] {
  const blocks: Block[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }

    const fence = reFence.exec(line)
    if (fence) {
      const marker = fence[1]
      const body: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith(marker)) body.push(lines[i++])
      i++ // closing fence (or past the end while streaming)
      blocks.push({ type: "code", lang: fence[2], code: body.join("\n") })
      continue
    }

    const heading = reHeading.exec(line)
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2] })
      i++
      continue
    }

    if (reHr.test(line)) {
      blocks.push({ type: "hr" })
      i++
      continue
    }

    if (reQuote.test(line)) {
      const body: string[] = []
      while (i < lines.length && lines[i].trim() && (reQuote.test(lines[i]) || !startsBlock(lines[i]))) {
        body.push(lines[i++].replace(reQuote, ""))
      }
      blocks.push({ type: "quote", children: parseBlocks(body) })
      continue
    }

    const item = reList.exec(line)
    if (item) {
      const indent = item[1].length
      const ordered = /\d/.test(item[2])
      const items: Block[][] = []
      while (i < lines.length) {
        const m = reList.exec(lines[i])
        if (!m || m[1].length !== indent || /\d/.test(m[2]) !== ordered) break
        const body = [m[3]]
        const pad = indent + m[2].length + 1
        i++
        while (i < lines.length) {
          const l = lines[i]
          const lead = l.length - l.trimStart().length
          if (!l.trim()) {
            const n = lines[i + 1]
            if (n != null && n.trim() && n.length - n.trimStart().length > indent) {
              body.push("")
              i++
              continue
            }
            break
          }
          if (lead > indent) body.push(l.slice(Math.min(lead, pad)))
          else if (!startsBlock(l, lines[i + 1])) body.push(l)
          else break
          i++
        }
        items.push(parseBlocks(body))
      }
      blocks.push({ type: "list", ordered, start: ordered ? parseInt(item[2], 10) : 1, items })
      continue
    }

    const next = lines[i + 1]
    if (line.includes("|") && next != null && reTableSep.test(next) && next.includes("-")) {
      const head = splitRow(line)
      const align: Align[] = splitRow(next).map((c) =>
        c.startsWith(":") && c.endsWith(":")
          ? "center"
          : c.endsWith(":")
            ? "right"
            : c.startsWith(":")
              ? "left"
              : null
      )
      const rows: string[][] = []
      i += 2
      while (i < lines.length && lines[i].trim() && lines[i].includes("|"))
        rows.push(splitRow(lines[i++]))
      blocks.push({ type: "table", align, head, rows })
      continue
    }

    const para: string[] = [line.trim()]
    i++
    while (i < lines.length && lines[i].trim() && !startsBlock(lines[i], lines[i + 1]))
      para.push(lines[i++].trim())
    blocks.push({ type: "p", text: para.join(" ") })
  }
  return blocks
}

/* ── inline ── */

function safeHref(url: string) {
  const s = url.trim()
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return /^(https?|mailto):/i.test(s) ? s : null
  return s.startsWith("//") ? null : s
}

const linkClass =
  "font-bold text-ink underline decoration-2 decoration-ink underline-offset-[3px] transition-colors hover:bg-primary hover:text-primary-foreground"

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^(https?:)?\/\//i.test(href)
  return (
    <a
      href={href}
      className={linkClass}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  )
}

function closing(src: string, token: string, from: number) {
  let j = src.indexOf(token, from)
  while (j !== -1 && src[j - 1] === "\\") j = src.indexOf(token, j + 1)
  return j
}

function parseInline(src: string, key = "i"): React.ReactNode[] {
  const out: React.ReactNode[] = []
  let buf = ""
  let i = 0
  const flush = () => {
    if (buf) out.push(buf)
    buf = ""
  }
  const k = () => `${key}-${out.length}`

  while (i < src.length) {
    const c = src[i]
    const rest = src.slice(i)
    const prev = i > 0 ? src[i - 1] : " "

    if (c === "\\" && /[\\`*_{}[\]()#+\-.!~|>]/.test(src[i + 1] ?? "")) {
      buf += src[i + 1]
      i += 2
      continue
    }

    if (c === "`") {
      const m = /^(`+)([\s\S]*?[^`])\1(?!`)/.exec(rest)
      if (m) {
        flush()
        out.push(
          <code
            key={k()}
            className="rounded-[3px] border border-border bg-paper-alt px-[5px] py-[1px] font-cb-mono text-[0.88em] font-bold text-ink"
          >
            {m[2].replace(/^ (.*) $/, "$1")}
          </code>
        )
        i += m[0].length
        continue
      }
    }

    if (c === "[") {
      const m = /^\[((?:\\.|[^\]])+)\]\(\s*<?((?:[^()\s<>]|\([^()\s]*\))+)>?(?:\s+"[^"]*")?\s*\)/.exec(rest)
      if (m) {
        flush()
        const href = safeHref(m[2])
        const inner = parseInline(m[1], k())
        out.push(
          href ? (
            <A key={k()} href={href}>
              {inner}
            </A>
          ) : (
            <React.Fragment key={k()}>{inner}</React.Fragment>
          )
        )
        i += m[0].length
        continue
      }
    }

    if ((c === "*" || c === "_" || c === "~") && src[i + 1] === c && src[i + 2] && src[i + 2] !== " ") {
      const end = closing(src, c + c, i + 2)
      if (end > i + 2 && (c !== "_" || !/\w/.test(prev))) {
        flush()
        const inner = parseInline(src.slice(i + 2, end), k())
        out.push(
          c === "~" ? (
            <del key={k()} className="text-ink-dim">
              {inner}
            </del>
          ) : (
            <strong key={k()} className="font-bold text-ink">
              {inner}
            </strong>
          )
        )
        i = end + 2
        continue
      }
    }

    if (
      (c === "*" || c === "_") &&
      src[i + 1] &&
      src[i + 1] !== " " &&
      src[i + 1] !== c &&
      (c === "*" || !/\w/.test(prev))
    ) {
      let end = closing(src, c, i + 1)
      while (end !== -1 && src[end + 1] === c) end = closing(src, c, end + 2)
      if (end > i + 1 && src[end - 1] !== " " && (c === "*" || !/\w/.test(src[end + 1] ?? ""))) {
        flush()
        out.push(
          <em key={k()} className="italic">
            {parseInline(src.slice(i + 1, end), k())}
          </em>
        )
        i = end + 1
        continue
      }
    }

    if ((c === "h" || c === "w") && !/\w/.test(prev)) {
      const m = /^(?:https?:\/\/|www\.)[^\s<]+[^\s<.,:;"')\]!?]/.exec(rest)
      if (m) {
        flush()
        const href = m[0].startsWith("www.") ? `https://${m[0]}` : m[0]
        out.push(
          <A key={k()} href={href}>
            {m[0]}
          </A>
        )
        i += m[0].length
        continue
      }
    }

    buf += c
    i++
  }
  flush()
  return out
}

/* ── blocks → elements ── */

const reNumeric = /^[-+−]?[$€£¥]?\s?\d[\d,.\s]*(%|[kKmMbB])?$/
const alignClass = { left: "text-left", center: "text-center", right: "text-right" } as const
const headingClass: Record<number, string> = {
  1: "text-[20px] leading-[28px] font-extrabold",
  2: "text-[16px] leading-[24px] font-bold",
  3: "text-[14px] leading-[22px] font-bold",
}

function renderBlocks(blocks: Block[], key: string, tight = false): React.ReactNode[] {
  return blocks.map((b, n) => {
    const k = `${key}.${n}`
    const gap = "mt-[10px] first:mt-0"
    switch (b.type) {
      case "heading": {
        const Tag = `h${b.level}` as "h1"
        return (
          <Tag
            key={k}
            className={cn(
              "mt-[16px] tracking-[-0.015em] text-ink first:mt-0",
              headingClass[b.level] ?? "text-[14px] leading-[22px] font-bold"
            )}
          >
            {parseInline(b.text, k)}
          </Tag>
        )
      }
      case "p":
        return tight ? (
          <React.Fragment key={k}>{parseInline(b.text, k)}</React.Fragment>
        ) : (
          <p key={k} className={gap}>
            {parseInline(b.text, k)}
          </p>
        )
      case "code":
        return <CodeBlock key={k} code={b.code} language={b.lang || undefined} size="sm" className={gap} />
      case "hr":
        return <hr key={k} className="my-[16px] h-[2px] border-0 bg-border first:mt-0" />
      case "quote":
        return (
          <blockquote
            key={k}
            className={cn(
              gap,
              "cb-frame bg-paper-alt px-[14px] py-[10px] text-ink-dim shadow-cb-tight"
            )}
          >
            {renderBlocks(b.children, k)}
          </blockquote>
        )
      case "list": {
        const Tag = b.ordered ? "ol" : "ul"
        return (
          <Tag
            key={k}
            start={b.ordered && b.start !== 1 ? b.start : undefined}
            className={cn(
              gap,
              "grid gap-[6px] pl-[20px]",
              b.ordered
                ? "list-decimal marker:font-cb-mono marker:font-bold marker:text-ink"
                : "list-square marker:text-ink"
            )}
          >
            {b.items.map((item, j) => {
              const single =
                item.length > 0 && item[0].type === "p" && item.slice(1).every((x) => x.type === "list")
              return (
                <li key={j} className="pl-[4px] [&>ol]:mt-[6px] [&>ul]:mt-[6px]">
                  {single
                    ? [
                        ...renderBlocks([item[0]], `${k}.${j}`, true),
                        ...renderBlocks(item.slice(1), `${k}.${j}s`),
                      ]
                    : renderBlocks(item, `${k}.${j}`)}
                </li>
              )
            })}
          </Tag>
        )
      }
      case "table":
        return (
          <div key={k} className={cn(gap, "w-full overflow-x-auto border-2 border-border bg-card shadow-cb-tight")}>
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="border-b-2 border-border bg-primary text-primary-foreground">
                  {b.head.map((h, j) => (
                    <th
                      key={j}
                      className={cn(
                        "px-[12px] py-[10px] font-bold whitespace-nowrap",
                        alignClass[b.align[j] ?? "left"]
                      )}
                    >
                      {parseInline(h, `${k}h${j}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j} className="border-b-2 border-border bg-card last:border-0">
                    {b.head.map((_, c) => {
                      const cell = r[c] ?? ""
                      const numeric = reNumeric.test(cell)
                      return (
                        <td
                          key={c}
                          className={cn(
                            "px-[12px] py-[9px] font-medium text-ink",
                            numeric && "font-cb-mono tabular-nums",
                            alignClass[b.align[c] ?? (numeric ? "right" : "left")]
                          )}
                        >
                          {parseInline(cell, `${k}r${j}c${c}`)}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
    }
  })
}

function Markdown({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** The Markdown source. */
  children: string
}) {
  const blocks = parseBlocks((children ?? "").replace(/\r\n?/g, "\n").split("\n"))
  return (
    <div
      data-slot="markdown"
      className={cn("min-w-0 text-[14px] leading-[22px] break-words", className)}
      {...props}
    >
      {renderBlocks(blocks, "md")}
    </div>
  )
}

export { Markdown }
