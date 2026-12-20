"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Terracotta Linen
 * 10px-radius code surface framed by a 0.5px warm-charcoal hairline, pairing warm parchment in light mode and
 * deep charcoal in dark mode with JetBrains Mono typography, an optional 36px filename bar, and a 6px-radius copy action.
 *   <CodeBlock filename="refunds.ts" code={source} />
 *   <CodeBlock><CodeKeyword>const</CodeKeyword> total = <CodeString>"$128,400"</CodeString></CodeBlock>
 */
const codeTokenClasses = {
  keyword: "text-(--tl-code-key)",
  string: "text-(--tl-code-add)",
  comment: "text-(--tl-code-dim)",
  added: "text-(--tl-code-add)",
  removed: "text-(--tl-code-del)",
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

const fgMix = (pct: number) => `color-mix(in oklab, var(--tl-code-fg) ${pct}%, transparent)`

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

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    []
  )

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
        "tl-focus grid size-[26px] shrink-0 cursor-pointer place-items-center rounded-(--tl-r-tag) text-(--tl-code-dim) transition-colors duration-(--tl-quick) outline-none hover:bg-(--code-hover) hover:text-(--tl-code-fg) [&_svg]:size-[14px] [&_svg]:stroke-[1.5]",
        !hasHeader &&
          "absolute top-[8px] right-[8px] border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-code-bg) opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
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
          "--code-hover": fgMix(8),
        } as React.CSSProperties
      }
      className={cn(
        "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-(--tl-r-card) border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-code-bg) text-(--tl-code-fg)",
        className
      )}
      {...props}
    >
      {hasHeader && (
        <div
          data-slot="code-block-header"
          className="flex min-h-(--tl-h-lg) min-w-0 items-center gap-(--tl-gap-sm) border-b-(length:--tl-hair-w) border-(--tl-hair) py-(--tl-py-sm) pr-[6px] pl-[12px] font-tl-mono text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-code-dim)"
        >
          {filename != null && <span className="min-w-0 truncate text-(--tl-code-fg)">{filename}</span>}
          {language != null && <span>{language}</span>}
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
          "overflow-x-auto px-[14px] py-[12px] font-tl-mono whitespace-pre outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--tl-focus)",
          size === "sm" ? "text-(length:--tl-text-xs) leading-[1.5]" : "text-(length:--tl-text-sm) leading-[1.55]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export { CodeBlock, CodeToken, CodeKeyword, CodeString, CodeComment, codeTokenClasses, type CodeTokenKind }
