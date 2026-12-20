"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Cerulean Air
 * 20px rounded sky-mist code surface (--ca-code-bg) set in DM Mono 11px/12.5px with a 42px capsule filename header,
 * 10px Micro language pill, and a 30px 10px-rounded .ca-tile-btn copy button that flashes emerald on success.
 */
const codeTokenClasses = {
  keyword: "text-(--ca-code-key)",
  string: "text-(--ca-code-add)",
  comment: "text-(--ca-code-dim)",
  added: "text-(--ca-code-add)",
  removed: "text-(--ca-code-del)",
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

const fgMix = (pct: number) => `color-mix(in oklab, var(--ca-code-fg) ${pct}%, transparent)`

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
  code?: string
  filename?: React.ReactNode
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
      data-copied={copied || undefined}
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code"}
      className={cn(
        "ca-tile-btn ca-press grid size-[30px] shrink-0 cursor-pointer place-items-center bg-card/85 text-(--ca-code-dim) transition-colors outline-none hover:bg-card hover:text-(--ca-code-fg) focus-visible:outline-[1.5px] focus-visible:outline-ring data-copied:text-(--ca-up) [&_svg]:size-[14px] [&_svg]:stroke-[1.35]",
        !hasHeader &&
          "absolute top-[10px] right-[10px] shadow-ca-soft opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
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
          "--code-hover": fgMix(10),
          "--code-line": fgMix(10),
        } as React.CSSProperties
      }
      className={cn(
        "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-[20px] bg-(--ca-code-bg) text-(--ca-code-fg)",
        className
      )}
      {...props}
    >
      {hasHeader && (
        <div
          data-slot="code-block-header"
          className="flex min-h-[42px] min-w-0 items-center gap-[8px] border-b border-(--code-line) px-[12px] py-[6px]"
        >
          {filename != null && (
            <span className="min-w-0 truncate rounded-full bg-card/80 px-[10px] py-[3px] font-ca-mono text-[11px] text-(--ca-code-fg)">
              {filename}
            </span>
          )}
          {language != null && (
            <span className="ca-micro rounded-full bg-(--ca-tint) px-[8px] py-[2px] text-(--ca-tint-ink) uppercase">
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
          "overflow-x-auto px-[18px] py-[14px] font-ca-mono whitespace-pre outline-none focus-visible:outline-[1.5px] focus-visible:outline-ring",
          size === "sm" ? "text-[11px] leading-[1.55]" : "text-[12.5px] leading-[1.6]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export { CodeBlock, CodeToken, CodeKeyword, CodeString, CodeComment, codeTokenClasses, type CodeTokenKind }
