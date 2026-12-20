import * as React from "react"

import { CodeBlock } from "@/components/riso/code-block"
import { cn } from "@/lib/utils"

/**
 * Markdown · Riso Press
 * Broadsheet prose renderer (zero innerHTML): upright Antonio uppercase headings, 14px Work Sans paragraphs,
 * 2px-framed halftone pull-quote boxes with a 3px drum-1 top rule, .dr-broken-rule dividers, ruled 3px-top ledger tables, and CodeBlock fenced slabs.
 * <Markdown>{reply}</Markdown>
 */
type ColAlign = "left" | "center" | "right" | null
type MdBlock =
  | { type: "heading"; level: number; text: string }
  | { type: "p"; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "hr" }
  | { type: "quote"; children: MdBlock[] }
  | { type: "list"; ordered: boolean; start: number; items: MdBlock[][] }
  | { type: "table"; align: ColAlign[]; head: string[]; rows: string[][] }

const fenceRx = /^ {0,3}(`{3,}|~{3,})\s*([\w+#.-]*)/
const headRx = /^ {0,3}(#{1,6})\s+(.*?)\s*#*\s*$/
const ruleRx = /^ {0,3}([-*_])(\s*\1){2,}\s*$/
const quoteRx = /^ {0,3}>\s?/
const listRx = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/
const sepRx = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/

function cellsOf(line: string) {
  let trimmed = line.trim()
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1)
  if (trimmed.endsWith("|") && !trimmed.endsWith("\\|")) trimmed = trimmed.slice(0, -1)
  return trimmed.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"))
}

function isBlockStart(line: string, next?: string) {
  return (
    fenceRx.test(line) ||
    headRx.test(line) ||
    ruleRx.test(line) ||
    quoteRx.test(line) ||
    listRx.test(line) ||
    (line.includes("|") && next != null && sepRx.test(next) && next.includes("-"))
  )
}

function parseDoc(lines: string[]): MdBlock[] {
  const out: MdBlock[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }

    const fence = fenceRx.exec(line)
    if (fence) {
      const delim = fence[1]
      const body: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith(delim)) body.push(lines[i++])
      i++
      out.push({ type: "code", lang: fence[2], code: body.join("\n") })
      continue
    }

    const heading = headRx.exec(line)
    if (heading) {
      out.push({ type: "heading", level: heading[1].length, text: heading[2] })
      i++
      continue
    }

    if (ruleRx.test(line)) {
      out.push({ type: "hr" })
      i++
      continue
    }

    if (quoteRx.test(line)) {
      const body: string[] = []
      while (i < lines.length && lines[i].trim() && (quoteRx.test(lines[i]) || !isBlockStart(lines[i]))) {
        body.push(lines[i++].replace(quoteRx, ""))
      }
      out.push({ type: "quote", children: parseDoc(body) })
      continue
    }

    const li = listRx.exec(line)
    if (li) {
      const indent = li[1].length
      const ordered = /\d/.test(li[2])
      const items: MdBlock[][] = []
      while (i < lines.length) {
        const m = listRx.exec(lines[i])
        if (!m || m[1].length !== indent || /\d/.test(m[2]) !== ordered) break
        const body = [m[3]]
        const pad = indent + m[2].length + 1
        i++
        while (i < lines.length) {
          const l = lines[i]
          const lead = l.length - l.trimStart().length
          if (!l.trim()) {
            const nxt = lines[i + 1]
            if (nxt != null && nxt.trim() && nxt.length - nxt.trimStart().length > indent) {
              body.push("")
              i++
              continue
            }
            break
          }
          if (lead > indent) body.push(l.slice(Math.min(lead, pad)))
          else if (!isBlockStart(l, lines[i + 1])) body.push(l)
          else break
          i++
        }
        items.push(parseDoc(body))
      }
      out.push({ type: "list", ordered, start: ordered ? parseInt(li[2], 10) : 1, items })
      continue
    }

    const next = lines[i + 1]
    if (line.includes("|") && next != null && sepRx.test(next) && next.includes("-")) {
      const head = cellsOf(line)
      const align: ColAlign[] = cellsOf(next).map((c) =>
        c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "right" : c.startsWith(":") ? "left" : null
      )
      const rows: string[][] = []
      i += 2
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) rows.push(cellsOf(lines[i++]))
      out.push({ type: "table", align, head, rows })
      continue
    }

    const para: string[] = [line.trim()]
    i++
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i], lines[i + 1])) para.push(lines[i++].trim())
    out.push({ type: "p", text: para.join(" ") })
  }
  return out
}

function sanitizeHref(url: string) {
  const s = url.trim()
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return /^(https?|mailto):/i.test(s) ? s : null
  return s.startsWith("//") ? null : s
}

const anchorStyle =
  "font-semibold text-(--dr-brand-text) underline decoration-current decoration-2 underline-offset-[3px] transition-colors hover:text-foreground"

function MdLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^(https?:)?\/\//i.test(href)
  return (
    <a href={href} className={anchorStyle} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  )
}

function findClose(src: string, token: string, from: number) {
  let idx = src.indexOf(token, from)
  while (idx !== -1 && src[idx - 1] === "\\") idx = src.indexOf(token, idx + 1)
  return idx
}

function renderInline(src: string, prefix = "in"): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  let text = ""
  let i = 0
  const pushText = () => {
    if (text) nodes.push(text)
    text = ""
  }
  const key = () => `${prefix}-${nodes.length}`

  while (i < src.length) {
    const ch = src[i]
    const tail = src.slice(i)
    const prev = i > 0 ? src[i - 1] : " "

    if (ch === "\\" && /[\\`*_{}[\]()#+\-.!~|>]/.test(src[i + 1] ?? "")) {
      text += src[i + 1]
      i += 2
      continue
    }

    if (ch === "`") {
      const m = /^(`+)([\s\S]*?[^`])\1(?!`)/.exec(tail)
      if (m) {
        pushText()
        nodes.push(
          <code key={key()} className="rounded-none border border-foreground/25 bg-(--dr-code-bg) px-[5px] py-px font-dr-mono text-[12px]">
            {m[2].replace(/^ (.*) $/, "$1")}
          </code>
        )
        i += m[0].length
        continue
      }
    }

    if (ch === "[") {
      const m = /^\[((?:\\.|[^\]])+)\]\(\s*<?((?:[^()\s<>]|\([^()\s]*\))+)>?(?:\s+"[^"]*")?\s*\)/.exec(tail)
      if (m) {
        pushText()
        const href = sanitizeHref(m[2])
        const inner = renderInline(m[1], key())
        nodes.push(href ? <MdLink key={key()} href={href}>{inner}</MdLink> : <React.Fragment key={key()}>{inner}</React.Fragment>)
        i += m[0].length
        continue
      }
    }

    if ((ch === "*" || ch === "_" || ch === "~") && src[i + 1] === ch && src[i + 2] && src[i + 2] !== " ") {
      const end = findClose(src, ch + ch, i + 2)
      if (end > i + 2 && (ch !== "_" || !/\w/.test(prev))) {
        pushText()
        const inner = renderInline(src.slice(i + 2, end), key())
        nodes.push(
          ch === "~" ? (
            <del key={key()} className="text-muted-foreground">{inner}</del>
          ) : (
            <strong key={key()} className="font-bold">{inner}</strong>
          )
        )
        i = end + 2
        continue
      }
    }

    if ((ch === "*" || ch === "_") && src[i + 1] && src[i + 1] !== " " && src[i + 1] !== ch && (ch === "*" || !/\w/.test(prev))) {
      let end = findClose(src, ch, i + 1)
      while (end !== -1 && src[end + 1] === ch) end = findClose(src, ch, end + 2)
      if (end > i + 1 && src[end - 1] !== " " && (ch === "*" || !/\w/.test(src[end + 1] ?? ""))) {
        pushText()
        nodes.push(
          <em key={key()} className="italic">
            {renderInline(src.slice(i + 1, end), key())}
          </em>
        )
        i = end + 1
        continue
      }
    }

    if ((ch === "h" || ch === "w") && !/\w/.test(prev)) {
      const m = /^(?:https?:\/\/|www\.)[^\s<]+[^\s<.,:;"')\]!?]/.exec(tail)
      if (m) {
        pushText()
        const href = m[0].startsWith("www.") ? `https://${m[0]}` : m[0]
        nodes.push(<MdLink key={key()} href={href}>{m[0]}</MdLink>)
        i += m[0].length
        continue
      }
    }

    text += ch
    i++
  }
  pushText()
  return nodes
}

const numRx = /^[-+−]?[$€£¥]?\s?\d[\d,.\s]*(%|[kKmMbB])?$/
const alignStyle = { left: "text-left", center: "text-center", right: "text-right" } as const
const titleScale: Record<number, string> = {
  1: "dr-display text-[28px]",
  2: "dr-display border-b border-foreground/40 pb-[4px] text-[22px]",
  3: "font-dr-mono text-[11px] font-bold tracking-[0.18em] uppercase",
}

function renderNodes(blocks: MdBlock[], prefix: string, inline = false): React.ReactNode[] {
  return blocks.map((b, n) => {
    const k = `${prefix}.${n}`
    const flowGap = "mt-[12px] first:mt-0"
    switch (b.type) {
      case "heading": {
        const HeadingTag = `h${b.level}` as "h1"
        return (
          <HeadingTag key={k} className={cn("mt-[18px] text-foreground first:mt-0", titleScale[b.level] ?? "font-dr-mono text-[11px] font-bold uppercase")}>
            {renderInline(b.text, k)}
          </HeadingTag>
        )
      }
      case "p":
        return inline ? (
          <React.Fragment key={k}>{renderInline(b.text, k)}</React.Fragment>
        ) : (
          <p key={k} className={flowGap}>
            {renderInline(b.text, k)}
          </p>
        )
      case "code":
        return <CodeBlock key={k} code={b.code} language={b.lang || undefined} size="sm" className={flowGap} />
      case "hr":
        return <hr key={k} className="dr-broken-rule my-[18px] border-0 first:mt-0" />
      case "quote":
        return (
          <blockquote key={k} className={cn(flowGap, "dr-halftone border-2 border-(--dr-rule) border-t-[3px] border-t-primary bg-surface-2/60 px-[14px] py-[10px] text-foreground")}>
            {renderNodes(b.children, k)}
          </blockquote>
        )
      case "list": {
        const ListTag = b.ordered ? "ol" : "ul"
        return (
          <ListTag
            key={k}
            start={b.ordered && b.start !== 1 ? b.start : undefined}
            className={cn(
              flowGap,
              "grid gap-[6px] pl-[20px]",
              b.ordered ? "list-decimal marker:font-dr-mono marker:text-[11px] marker:font-bold marker:text-primary" : "list-square marker:text-primary"
            )}
          >
            {b.items.map((item, j) => {
              const compact = item.length > 0 && item[0].type === "p" && item.slice(1).every((x) => x.type === "list")
              return (
                <li key={j} className="pl-[4px] [&>ol]:mt-[6px] [&>ul]:mt-[6px]">
                  {compact ? [...renderNodes([item[0]], `${k}.${j}`, true), ...renderNodes(item.slice(1), `${k}.${j}s`)] : renderNodes(item, `${k}.${j}`)}
                </li>
              )
            })}
          </ListTag>
        )
      }
      case "table":
        return (
          <div key={k} className={cn(flowGap, "w-full overflow-x-auto")}>
            <table className="w-full border-collapse border-t-[3px] border-(--dr-rule) text-[14px]">
              <thead className="border-b-2 border-(--dr-rule)">
                <tr>
                  {b.head.map((h, j) => (
                    <th
                      key={j}
                      className={cn("dr-label py-[8px] pr-[14px] whitespace-nowrap text-foreground last:pr-0", alignStyle[b.align[j] ?? "left"])}
                    >
                      {renderInline(h, `${k}h${j}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j} className="border-b border-foreground/40 last:border-b-0">
                    {b.head.map((_, c) => {
                      const val = r[c] ?? ""
                      const isNum = numRx.test(val)
                      return (
                        <td
                          key={c}
                          className={cn("py-[8px] pr-[14px] last:pr-0", isNum && "dr-num text-[12px]", alignStyle[b.align[c] ?? (isNum ? "right" : "left")])}
                        >
                          {renderInline(val, `${k}r${j}c${c}`)}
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
  /** Markdown source string. */
  children: string
}) {
  const ast = parseDoc((children ?? "").replace(/\r\n?/g, "\n").split("\n"))
  return (
    <div data-slot="markdown" className={cn("min-w-0 text-[14px] leading-[1.5] break-words", className)} {...props}>
      {renderNodes(ast, "md")}
    </div>
  )
}

export { Markdown }
