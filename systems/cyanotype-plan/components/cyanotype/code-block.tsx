"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Cyanotype Plan
 * Blueprint specification code plate (.hb-board frame + .hb-grid subtle drafting paper wash):
 * optional 28px .hb-chrome titlebar with three 5px dots, filename, and language stamp,
 * IBM Plex Mono body, and an .hb-tool copy trigger.
 *   <CodeBlock filename="refunds.ts" language="ts" code={source} />
 */
const codeTokenClasses = {
  keyword: "text-(--hb-code-key)",
  string: "text-(--hb-code-add)",
  comment: "text-(--hb-code-dim)",
  added: "text-(--hb-code-add)",
  removed: "text-(--hb-code-del)",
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
        "hb-tool hb-press inline-flex h-[24px] shrink-0 cursor-pointer items-center gap-[5px] px-[8px] font-hb-mono text-[10px] font-semibold  text-(--hb-code-dim) outline-none hover:text-(--hb-code-fg) focus-visible:outline-[1.5px] focus-visible:outline-primary [&_svg]:size-[12px] [&_svg]:stroke-[1.5]",
        !hasHeader &&
          "absolute top-[8px] end-[8px] bg-(--hb-code-bg) opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
      )}
    >
      {copied ? <CheckIcon aria-hidden className="text-(--hb-success)" /> : <CopyIcon aria-hidden />}
      <span>{copied ? "Copied" : "Copy"}</span>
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
        "hb-board group/code-block relative flex w-full min-w-0 flex-col overflow-hidden bg-(--hb-code-bg) text-(--hb-code-fg)",
        className
      )}
      {...props}
    >
      {hasHeader && (
        <div
          data-slot="code-block-header"
          className="hb-chrome h-[34px] gap-(--hb-gap-tight) pe-[8px] ps-[14px]"
        >
          <span className="hb-coord">Sheet A-204</span>
          {filename != null && <span className="min-w-0 truncate normal-case tracking-normal text-[12px] font-semibold text-(--hb-code-fg)">{filename}</span>}
          {language != null && <span className="hb-key-chip h-[20px] border border-(--hb-hair) bg-card px-[6px] text-[10px] text-(--hb-ink-dim)">{language}</span>}
          <span className="ms-auto" />
          {copyButton}
        </div>
      )}
      {!hasHeader && copyButton}
      <pre
        ref={preRef}
        data-slot="code-block-content"
        tabIndex={0}
        className={cn(
          "hb-grid overflow-x-auto px-[16px] py-[14px] font-hb-mono whitespace-pre outline-none focus-visible:outline-[1.5px] focus-visible:-outline-offset-2 focus-visible:outline-primary",
          size === "sm" ? "text-[11px] leading-[18px]" : "text-[12px] leading-[20px]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export { CodeBlock, CodeToken, CodeKeyword, CodeString, CodeComment, codeTokenClasses, type CodeTokenKind }
