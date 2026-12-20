"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Sage Botanica
 * Leaf-cut code vessel (`rounded-[14px] rounded-bl-[24px]`) on `--sb-code-bg` with a 1px `--sb-vein` border and zero shadow.
 * Header pairs `JetBrains Mono` filename + uppercase spec language with a 30×30 (`rounded-[10px]`) botanical mini-squircle copy tile.
 *   <CodeBlock filename="refunds.ts" code={source} />
 *   <CodeBlock><CodeKeyword>const</CodeKeyword> total = <CodeString>"$128,400"</CodeString></CodeBlock>
 */
const codeTokenClasses = {
  keyword: "text-(--sb-code-key)",
  string: "text-(--sb-code-add)",
  comment: "text-(--sb-code-dim)",
  added: "text-(--sb-code-add)",
  removed: "text-(--sb-code-del)",
} as const

type CodeTokenKind = keyof typeof codeTokenClasses

function CodeToken({ kind, className, ...props }: React.ComponentProps<"span"> & { kind: CodeTokenKind }) {
  return <span data-slot="code-token" data-kind={kind} className={cn(codeTokenClasses[kind], className)} {...props} />
}

function CodeKeyword(props: React.ComponentProps<"span">) {
  return <CodeToken kind="keyword" {...props} />
}
function CodeString(props: React.ComponentProps<"span">) {
  return <CodeToken kind="string" {...props} />
}
function CodeComment(props: React.ComponentProps<"span">) {
  return <CodeToken kind="comment" {...props} />
}

const fgMix = (pct: number) => `color-mix(in oklab, var(--sb-code-fg) ${pct}%, transparent)`

function CodeBlock({
  className,
  code,
  filename,
  language,
  copyable = true,
  size = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Plain source. Rendered as is and used by the copy button. */
  code?: string
  filename?: React.ReactNode
  /** Shown in the header next to the filename, e.g. "ts". */
  language?: string
  copyable?: boolean
  size?: "sm" | "default"
}) {
  const preRef = React.useRef<HTMLPreElement>(null)
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  const copy = async () => {
    const text = code ?? preRef.current?.textContent ?? ""
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1400)
    } catch (error) {
      console.warn("CodeBlock: could not copy", error)
    }
  }

  const hasHeader = filename != null || language != null

  const copyButton = copyable ? (
    <button
      type="button"
      data-slot="code-block-copy"
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code"}
      className={cn(
        "sb-press grid size-[30px] shrink-0 cursor-pointer place-items-center rounded-[10px] bg-(--code-tile) text-(--sb-code-dim) transition-[color,background-color,transform] duration-[180ms] ease-(--sb-ease) outline-none hover:bg-(--code-hover) hover:text-(--sb-code-fg) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring [&_svg]:size-[15px] [&_svg]:stroke-[1.5]",
        !hasHeader &&
          "absolute top-[10px] right-[10px] opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
      )}
    >
      {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  ) : null

  return (
    <div
      data-slot="code-block"
      data-size={size}
      style={
        {
          "--code-tile": fgMix(6),
          "--code-hover": fgMix(12),
          "--code-line": fgMix(11),
        } as React.CSSProperties
      }
      className={cn(
        "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-[14px] rounded-bl-[24px] border border-(--sb-vein) bg-(--sb-code-bg) text-(--sb-code-fg) shadow-none",
        className
      )}
      {...props}
    >
      {hasHeader && (
        <div
          data-slot="code-block-header"
          className="flex min-w-0 items-center gap-[10px] border-b border-(--code-line) py-[8px] pr-[10px] pl-[16px] font-sb-mono text-[12px] text-(--sb-code-dim)"
        >
          {filename != null && <span className="min-w-0 truncate font-medium text-(--sb-code-fg)">{filename}</span>}
          {language != null && (
            <span className="rounded-[8px] bg-(--code-tile) px-[7px] py-[2px] font-sb-sans text-[9px] font-semibold uppercase tracking-[0.06em] text-(--sb-code-dim)">
              {language}
            </span>
          )}
          <span className="ml-auto" />
          {copyButton}
        </div>
      )}
      {!hasHeader && copyButton}
      <pre
        ref={preRef}
        data-slot="code-block-content"
        tabIndex={0}
        className={cn(
          "overflow-x-auto px-[16px] py-[14px] font-sb-mono whitespace-pre outline-none focus-visible:outline-[1.5px] focus-visible:-outline-offset-[2px] focus-visible:outline-ring",
          size === "sm" ? "text-[12px] leading-[19px]" : "text-[13px] leading-[21px]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export { CodeBlock, CodeToken, CodeKeyword, CodeString, CodeComment, codeTokenClasses, type CodeTokenKind }
