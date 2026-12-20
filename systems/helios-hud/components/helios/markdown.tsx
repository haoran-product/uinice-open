import * as React from "react"

import { CodeBlock } from "@/components/helios/code-block"
import { cn } from "@/lib/utils"

/**
 * Markdown · Helios HUD
 * Zero-dependency tactical readout renderer for AI-7 transmissions.
 * Renders Chakra Petch uppercase headings with 1px rules on H1/H2, Archivo 13px body copy,
 * 1px-framed Azeret Mono inline code tokens, 3px primary-railed blockquotes, obsidian CodeBlock fences, and 34px-row framed tables.
 * Usage: <ChatMessage from="assistant"><Markdown>{reply}</Markdown></ChatMessage>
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
      i++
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
        c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "right" : c.startsWith(":") ? "left" : null
      )
      const rows: string[][] = []
      i += 2
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) rows.push(splitRow(lines[i++]))
      blocks.push({ type: "table", align, head, rows })
      continue
    }

    const para: string[] = [line.trim()]
    i++
    while (i < lines.length && lines[i].trim() && !startsBlock(lines[i], lines[i + 1])) para.push(lines[i++].trim())
    blocks.push({ type: "p", text: para.join(" ") })
  }
  return blocks
}

function safeHref(url: string) {
  const s = url.trim()
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return /^(https?|mailto):/i.test(s) ? s : null
  return s.startsWith("//") ? null : s
}

const linkClass =
  "font-hh-mono text-[0.94em] font-semibold text-(--hh-brand-text) underline decoration-(--hh-brand) decoration-(length:--hh-frame) underline-offset-4 transition-colors duration-(--hh-quick) ease-hh hover:text-foreground"

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^(https?:)?\/\//i.test(href)
  return (
    <a href={href} className={linkClass} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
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
            className="rounded-none border-(length:--hh-hair) border-border bg-surface-2 px-[5px] py-px font-hh-mono text-hh-ctl text-(--hh-brand-text)"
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
        out.push(href ? <A key={k()} href={href}>{inner}</A> : <React.Fragment key={k()}>{inner}</React.Fragment>)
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
            <del key={k()} className="text-muted-foreground">{inner}</del>
          ) : (
            <strong key={k()} className="font-semibold text-foreground">{inner}</strong>
          )
        )
        i = end + 2
        continue
      }
    }

    if ((c === "*" || c === "_") && src[i + 1] && src[i + 1] !== " " && src[i + 1] !== c && (c === "*" || !/\w/.test(prev))) {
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
        out.push(<A key={k()} href={href}>{m[0]}</A>)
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

const reNumeric = /^[-+−]?[$€£¥]?\s?\d[\d,.\s]*(%|[kKmMbB])?$/
const alignClass = { left: "text-left", center: "text-center", right: "text-right" } as const
const headingClass: Record<number, string> = {
  1: "text-hh-section border-b-(length:--hh-hair) border-border pb-(--hh-gap-led)",
  2: "text-hh-read border-b-(length:--hh-hair) border-border pb-1",
  3: "text-hh-body tracking-[0.06em]",
}

function renderBlocks(blocks: Block[], key: string, tight = false): React.ReactNode[] {
  return blocks.map((b, n) => {
    const k = `${key}.${n}`
    const gap = "mt-(--hh-gap-chip) first:mt-0"
    switch (b.type) {
      case "heading": {
        const Tag = `h${b.level}` as "h1"
        return (
          <Tag
            key={k}
            className={cn(
              "mt-(--hh-pad-tile) font-hh-display font-bold uppercase text-foreground first:mt-0",
              headingClass[b.level] ?? "text-hh-body"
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
        return <hr key={k} className="hh-rule my-(--hh-pad-tile) border-0 first:mt-0" />
      case "quote":
        return (
          <blockquote
            key={k}
            className={cn(
              gap,
              "hh-brackets border-(length:--hh-hair) border-border bg-surface-2/70 px-(--hh-pad-chip) py-(--hh-gap-led) text-muted-foreground"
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
              "grid gap-(--hh-gap-led) pl-(--hh-pad-tile)",
              b.ordered
                ? "list-decimal marker:font-hh-mono marker:text-hh-label marker:text-(--hh-brand-text)"
                : "list-square marker:text-primary"
            )}
          >
            {b.items.map((item, j) => {
              const single = item.length > 0 && item[0].type === "p" && item.slice(1).every((x) => x.type === "list")
              return (
                <li key={j} className="pl-0.5 [&>ol]:mt-1 [&>ul]:mt-1">
                  {single
                    ? [...renderBlocks([item[0]], `${k}.${j}`, true), ...renderBlocks(item.slice(1), `${k}.${j}s`)]
                    : renderBlocks(item, `${k}.${j}`)}
                </li>
              )
            })}
          </Tag>
        )
      }
      case "table":
        return (
          <div key={k} className={cn(gap, "hh-brackets w-full overflow-x-auto rounded-none border-(length:--hh-frame) border-border bg-card")}>
            <table className="w-full border-collapse font-hh-sans text-hh-body">
              <thead>
                <tr>
                  {b.head.map((h, j) => (
                    <th
                      key={j}
                      className={cn(
                        "h-[28px] border-b-(length:--hh-frame) border-input bg-surface-2 px-(--hh-pad-chip) font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase whitespace-nowrap text-muted-foreground",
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
                  <tr key={j} className="h-(--hh-ctl) border-b-(length:--hh-hair) border-border last:border-0">
                    {b.head.map((_, c) => {
                      const cell = r[c] ?? ""
                      const numeric = reNumeric.test(cell)
                      return (
                        <td
                          key={c}
                          className={cn(
                            "px-(--hh-pad-chip)",
                            numeric && "font-hh-mono text-hh-ctl tabular-nums",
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
  children: string
}) {
  const blocks = parseBlocks((children ?? "").replace(/\r\n?/g, "\n").split("\n"))
  return (
    <div data-slot="markdown" className={cn("min-w-0 font-hh-sans text-hh-body break-words text-foreground", className)} {...props}>
      {renderBlocks(blocks, "md")}
    </div>
  )
}

export { Markdown }
