"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Helios HUD
 * Obsidian telemetry terminal buffer (--hh-code-bg) inside a 1.5px bracketed frame (.hh-brackets + .hh-rail-top).
 * Features a 34px mono header bar (`// FILENAME` + bracketed language tag + framed COPY actuator) and Azeret Mono code readout.
 * Usage: <CodeBlock filename="guard.toml" language="TOML" code="crc32_strict = true" />
 */
const codeTokenClasses = {
  keyword: "text-(--hh-code-key)",
  string: "text-(--hh-code-add)",
  comment: "text-(--hh-code-dim)",
  added: "text-(--hh-code-add)",
  removed: "text-(--hh-code-del)",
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

const fgMix = (pct: number) => `color-mix(in oklab, var(--hh-code-fg) ${pct}%, transparent)`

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
        "hh-press inline-flex h-(--hh-ctl-xs) shrink-0 cursor-pointer items-center gap-1 rounded-none border-(length:--hh-hair) border-(--code-line) px-(--hh-gap-led) font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-(--hh-code-dim) outline-none hover:border-(--hh-code-key) hover:bg-(--code-hover) hover:text-(--hh-code-key) focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-(--hh-code-key) [&_svg]:size-3",
        !hasHeader &&
          "absolute top-(--hh-gap-led) right-(--hh-gap-led) bg-(--hh-code-bg) opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
      )}
    >
      {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
      <span>{copied ? "OK" : "COPY"}</span>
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
          "--code-ring": fgMix(30),
          "--code-line": fgMix(16),
        } as React.CSSProperties
      }
      className={cn(
        "hh-brackets hh-rail-top group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-(--hh-code-bg) pt-(--hh-rail) text-(--hh-code-fg)",
        className
      )}
      {...props}
    >
      {hasHeader && (
        <div
          data-slot="code-block-header"
          className="flex min-h-(--hh-ctl) min-w-0 items-center gap-(--hh-gap-led) border-b-(length:--hh-hair) border-(--code-line) px-(--hh-pad-chip) font-hh-mono text-hh-label tracking-[0.06em] uppercase text-(--hh-code-dim)"
        >
          {filename != null && (
            <span className="min-w-0 truncate font-semibold text-(--hh-code-key) before:mr-1 before:opacity-60 before:content-['//']">
              {filename}
            </span>
          )}
          {language != null && (
            <span className="hh-bracket-label shrink-0 font-hh-mono text-hh-micro text-(--hh-code-dim)">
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
          "overflow-x-auto px-(--hh-pad-chip) py-(--hh-gap-chip) font-hh-mono whitespace-pre outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:-outline-offset-2 focus-visible:outline-(--hh-code-key)",
          size === "sm" ? "text-hh-label leading-[1.6]" : "text-hh-body leading-[1.55]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export { CodeBlock, CodeToken, CodeKeyword, CodeString, CodeComment, codeTokenClasses, type CodeTokenKind }
