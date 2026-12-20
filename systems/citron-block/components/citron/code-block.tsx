"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Citron Block
 * Neo-brutal 2px-bordered code container (`cb-block`) with a 2px-divided paper-alt filename strip
 * and a 28px bordered square copy button that turns citron yellow when copied.
 *   <CodeBlock filename="refunds.ts" code={source} />
 *   <CodeBlock><CodeKeyword>const</CodeKeyword> total = <CodeString>"$128,400"</CodeString></CodeBlock>
 */
const codeTokenClasses = {
  keyword: "text-(--cb-code-key) font-bold",
  string: "text-(--cb-code-add)",
  comment: "text-(--cb-code-dim)",
  added: "text-(--cb-code-add)",
  removed: "text-(--cb-code-del)",
} as const

type CodeTokenKind = keyof typeof codeTokenClasses

function CodeToken({
  kind,
  className,
  ...props
}: React.ComponentProps<"span"> & { kind: CodeTokenKind }) {
  return (
    <span
      data-slot="code-token"
      data-kind={kind}
      className={cn(codeTokenClasses[kind], className)}
      {...props}
    />
  )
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
      // clipboard blocked (insecure context / permissions): the button stays as it is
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
        "cb-frame grid size-[28px] shrink-0 cursor-pointer place-items-center transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground [&_svg]:size-[14px]",
        copied
          ? "bg-primary text-primary-foreground"
          : "bg-card text-ink hover:bg-citron-tint",
        !hasHeader &&
          "absolute top-[8px] right-[8px] opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
      )}
    >
      {copied ? <CheckIcon aria-hidden strokeWidth={2.6} /> : <CopyIcon aria-hidden strokeWidth={2.2} />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  ) : null

  return (
    <div
      data-slot="code-block"
      data-size={size}
      className={cn(
        "group/code-block cb-block relative flex w-full min-w-0 flex-col overflow-hidden bg-(--cb-code-bg) text-(--cb-code-fg)",
        className
      )}
      {...props}
    >
      {hasHeader && (
        <div
          data-slot="code-block-header"
          className="flex min-w-0 items-center gap-[8px] border-b-2 border-border bg-paper-alt py-[6px] pr-[8px] pl-[12px] font-cb-mono text-[11px] font-bold text-ink-dim"
        >
          {filename != null && (
            <span className="min-w-0 truncate text-ink">{filename}</span>
          )}
          {language != null && (
            <span className="cb-mono-tag border border-border bg-card px-[5px] py-[1px] text-[10px] text-ink">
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
          "overflow-x-auto px-[14px] py-[12px] font-cb-mono whitespace-pre outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
          size === "sm" ? "text-[12px] leading-[19px]" : "text-[13px] leading-[21px]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export {
  CodeBlock,
  CodeToken,
  CodeKeyword,
  CodeString,
  CodeComment,
  codeTokenClasses,
  type CodeTokenKind,
}
