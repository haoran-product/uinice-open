"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Riso Press
 * Galley proof code slab: 3px ink top rule, 1px 40% frame on warm code stock, 4-ink .dr-ribbon and .dr-chip language tag in the header,
 * square 23px .dr-plate copy slug, and Spline Sans Mono code body.
 * <CodeBlock filename="press.ts" language="ts" code="const drum = 'carmine'" />
 */
const codeTokenClasses = {
  keyword: "text-(--dr-code-key) font-bold",
  string: "text-(--dr-code-add)",
  comment: "text-(--dr-code-dim)",
  added: "text-(--dr-code-add)",
  removed: "text-(--dr-code-del)",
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
  const resetRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => () => {
    if (resetRef.current) clearTimeout(resetRef.current)
  }, [])

  const copySource = async () => {
    const raw = code ?? preRef.current?.textContent ?? ""
    try {
      await navigator.clipboard.writeText(raw)
      setCopied(true)
      if (resetRef.current) clearTimeout(resetRef.current)
      resetRef.current = setTimeout(() => setCopied(false), 1400)
    } catch (error) {
      console.warn("CodeBlock: could not copy", error)
    }
  }

  const showBar = filename != null || language != null

  const copyTrigger = copyable ? (
    <button
      type="button"
      data-slot="code-block-copy"
      onClick={copySource}
      aria-label={copied ? "Copied" : "Copy code"}
      className={cn(
        "dr-plate grid size-(--dr-ctl-h-xs) shrink-0 cursor-pointer place-items-center rounded-none outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) [&_svg]:size-[12px]",
        !showBar &&
          "absolute top-[8px] right-[8px] opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
      )}
    >
      {copied ? <CheckIcon aria-hidden className="text-(--dr-spark)" /> : <CopyIcon aria-hidden />}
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
        "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-none border border-foreground/40 border-t-[3px] border-t-(--dr-rule) bg-(--dr-code-bg) text-(--dr-code-fg)",
        className
      )}
      {...props}
    >
      {showBar && (
        <div
          data-slot="code-block-header"
          className="flex min-w-0 items-center gap-[10px] border-b-2 border-(--dr-rule) bg-surface-2 px-[12px] py-[6px]"
        >
          <span className="dr-ribbon" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          {filename != null && <span className="dr-folio min-w-0 truncate text-foreground">{filename}</span>}
          {language != null && <span className="dr-chip">{language}</span>}
          <span className="ml-auto" />
          {copyTrigger}
        </div>
      )}
      {!showBar && copyTrigger}
      <pre
        ref={preRef}
        data-slot="code-block-content"
        tabIndex={0}
        className={cn(
          "overflow-x-auto px-[14px] py-[12px] font-dr-mono whitespace-pre outline-none focus-visible:outline-2 focus-visible:outline-(--dr-ink-blue)",
          size === "sm" ? "text-[11px] leading-[1.55]" : "text-[12px] leading-[1.6]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export { CodeBlock, CodeToken, CodeKeyword, CodeString, CodeComment, codeTokenClasses, type CodeTokenKind }
