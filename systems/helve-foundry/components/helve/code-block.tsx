"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Helve Foundry
 * Flat 2px specimen code sheet (.ha-code-plate) crowned by a 1px hairline rule: --ha-tray header bar with
 * hairline header, filename, bracketed language code, square carbon-inverting copy trigger, and IBM Plex Mono code.
 */
const codeTokenClasses = {
  keyword: "text-(--ha-code-key)",
  string: "text-(--ha-code-add)",
  comment: "text-(--ha-code-dim)",
  added: "text-(--ha-code-add)",
  removed: "text-(--ha-code-del)",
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
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code"}
      className={cn(
        "ha-focus grid size-[26px] shrink-0 cursor-pointer place-items-center rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card text-(--ha-code-dim) transition-colors duration-(--ha-quick) hover:border-(--ha-ink-line) hover:bg-(--ha-tray) hover:text-foreground [&_svg]:size-[13px] [&_svg]:stroke-[1.5]",
        !hasHeader && "absolute top-[8px] right-[8px] opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
      )}
    >
      {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
      <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
    </button>
  ) : null

  return (
    <div
      data-slot="code-block"
      data-size={size}
      className={cn(
        "ha-code-plate group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-code-bg) text-(--ha-code-fg)",
        className
      )}
      {...props}
    >
      {hasHeader && (
        <div
          data-slot="code-block-header"
          className="ha-meta flex min-h-[38px] min-w-0 items-center gap-[10px] ha-strip py-[6px] pr-[8px] pl-[14px] text-(--ha-code-dim)"
        >
          {filename != null && <span className="min-w-0 truncate font-semibold text-(--ha-code-fg)">{filename}</span>}
          {language != null && <span className="ha-index text-[10px]">{language}</span>}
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
          "ha-focus overflow-x-auto px-[16px] py-[14px] font-ha-mono whitespace-pre outline-none",
          size === "sm" ? "text-[11px] leading-[18px]" : "text-[12px] leading-[20px]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export { CodeBlock, CodeToken, CodeKeyword, CodeString, CodeComment, codeTokenClasses, type CodeTokenKind }
