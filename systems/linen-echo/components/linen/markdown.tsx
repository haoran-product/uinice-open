/**
 * Markdown · Linen Echo
 * Editorial Inter and Schibsted Grotesk prose renderer with hairline-framed 12px quote boxes
 * (zero left vertical bars), Fragment Mono inline code chips, and clean typographic hierarchy.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

type Block =
  | { kind: "h"; level: number; text: string }
  | { kind: "quote"; text: string }
  | { kind: "code"; lang: string; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "p"; text: string }

function parseDoc(source: string): Block[] {
  const lines = source.split(/\r?\n/)
  const out: Block[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim()
      const buf: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i])
        i++
      }
      i++
      out.push({ kind: "code", lang, text: buf.join("\n") })
      continue
    }
    const hm = line.match(/^(#{1,3})\s+(.*)$/)
    if (hm) {
      out.push({ kind: "h", level: hm[1].length, text: hm[2] })
      i++
      continue
    }
    if (line.startsWith("> ")) {
      const buf: string[] = []
      while (i < lines.length && lines[i].startsWith("> ")) {
        buf.push(lines[i].slice(2))
        i++
      }
      out.push({ kind: "quote", text: buf.join(" ") })
      continue
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ""))
        i++
      }
      out.push({ kind: "ul", items })
      continue
    }
    const buf: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith("> ") &&
      !lines[i].startsWith("```") &&
      !/^[-*]\s+/.test(lines[i])
    ) {
      buf.push(lines[i])
      i++
    }
    out.push({ kind: "p", text: buf.join(" ") })
  }
  return out
}

function renderInline(src: string): React.ReactNode[] {
  const parts = src.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return parts.map((seg, i) => {
    if (seg.startsWith("`") && seg.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded-[6px] border border-(--le-hair) bg-(--le-code) px-[5px] py-[1px] font-le-mono text-[12px] text-foreground"
        >
          {seg.slice(1, -1)}
        </code>
      )
    }
    if (seg.startsWith("**") && seg.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {seg.slice(2, -2)}
        </strong>
      )
    }
    return seg
  })
}

function Markdown({
  className,
  content,
  children,
  ...props
}: React.ComponentProps<"div"> & { content?: string }) {
  const raw = content ?? (typeof children === "string" ? children : "")
  const blocks = React.useMemo(() => parseDoc(raw), [raw])

  return (
    <div
      data-slot="markdown"
      className={cn("flex flex-col gap-[12px] font-le-sans text-[14px] leading-[22px] text-foreground", className)}
      {...props}
    >
      {blocks.map((block, i) => {
        if (block.kind === "h") {
          return (
            <div
              key={i}
              className={cn(
                "font-le-display text-foreground",
                block.level === 1 && "text-[24px] leading-[30px] font-normal tracking-[-0.15px]",
                block.level === 2 && "text-[18px] leading-[26px] font-medium tracking-[-0.045px]",
                block.level >= 3 && "text-[15px] leading-[22px] font-medium"
              )}
            >
              {renderInline(block.text)}
            </div>
          )
        }
        if (block.kind === "quote") {
          return (
            <blockquote
              key={i}
              className="rounded-[12px] border border-(--le-hair) bg-(--le-rail) px-[14px] py-[10px] text-[13px] leading-[20px] text-(--le-muted)"
            >
              {renderInline(block.text)}
            </blockquote>
          )
        }
        if (block.kind === "code") {
          return (
            <pre
              key={i}
              className="overflow-x-auto rounded-[12px] border border-(--le-hair) bg-(--le-code) px-[14px] py-[12px] font-le-mono text-[12px] leading-[19px] text-foreground"
            >
              <code>{block.text}</code>
            </pre>
          )
        }
        if (block.kind === "ul") {
          return (
            <ul key={i} className="flex list-disc flex-col gap-[4px] pl-[18px] text-(--le-muted)">
              {block.items.map((it, idx) => (
                <li key={idx} className="text-foreground">
                  {renderInline(it)}
                </li>
              ))}
            </ul>
          )
        }
        return (
          <p key={i} className="text-foreground">
            {renderInline(block.text)}
          </p>
        )
      })}
    </div>
  )
}

export { Markdown }
