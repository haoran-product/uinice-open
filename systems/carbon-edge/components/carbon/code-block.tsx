"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * CodeBlock · Carbon Edge
 * IBM Carbon Gray 100 (`--ce-code-bg` #161616) sharp 0px code snippet container in both light and dark modes,
 * crowned with a 2px IBM Blue top rail (`border-t-2 border-t-(--ce-brand)`) and a 40px `--ce-code-head` filename header.
 * Copy button is a crisp 32px 0px square with `.ce-focus` that shows a green check for 1.4s after copying `code` or rendered text.
 *   <CodeBlock filename="settlement.ts" code={source} />
 *   <CodeBlock><CodeKeyword>const</CodeKeyword> batchId = <CodeString>"STL-20261214-SG09"</CodeString></CodeBlock>
 */
const codeTokenClasses = {
  keyword: "text-(--ce-code-kw)",
  string: "text-(--ce-code-str)",
  comment: "text-(--ce-code-cmt)",
  added: "bg-(--ce-code-add) text-(--ce-code-str)",
  removed: "bg-(--ce-code-del) text-destructive",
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
        "ce-focus grid size-(--ce-ctl-sm) shrink-0 cursor-pointer place-items-center rounded-none text-(--ce-code-muted) transition-colors duration-100 ease-ce hover:bg-(--ce-shell-hover) hover:text-(--ce-code-fg) [&_svg]:size-4",
        copied && "text-(--ce-code-str)",
        !hasHeader &&
          "absolute top-2 right-2 border border-(--ce-code-border) bg-(--ce-code-head) opacity-0 group-focus-within/code-block:opacity-100 group-hover/code-block:opacity-100 pointer-coarse:opacity-100"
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
      className={cn(
        "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-none border border-(--ce-code-border) border-t-2 border-t-(--ce-brand) bg-(--ce-code-bg) text-(--ce-code-fg)",
        className
      )}
      {...props}
    >
      {hasHeader && (
        <div
          data-slot="code-block-header"
          className="flex h-(--ce-ctl-md) min-w-0 items-center gap-3 border-b border-(--ce-code-border) bg-(--ce-code-head) pr-1 pl-4 font-ce-mono text-[12px] leading-[16px] text-(--ce-code-muted)"
        >
          {filename != null && <span className="min-w-0 truncate font-semibold text-(--ce-code-fg)">{filename}</span>}
          {language != null && <span className="text-(--ce-code-dim)">{language}</span>}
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
          "ce-focus overflow-x-auto p-4 font-ce-mono whitespace-pre",
          size === "sm" ? "text-[11px] leading-[17px]" : "text-[12px] leading-[19px]"
        )}
      >
        <code>{children ?? code}</code>
      </pre>
    </div>
  )
}

export { CodeBlock, CodeToken, CodeKeyword, CodeString, CodeComment, codeTokenClasses, type CodeTokenKind }
