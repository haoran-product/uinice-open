"use client"

/**
 * CodeBlock · Linen Echo
 * 14px optical-ring studio code frame (.le-ring-card) over #F5F5F6 surface with Fragment Mono
 * syntax registers, 7.5% hairline filename header, and a 28px bordered copy button.
 */

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type CodeTokenKind = "keyword" | "string" | "comment" | "number" | "fn" | "type"

const codeTokenClasses: Record<CodeTokenKind, string> = {
  keyword: "font-medium text-foreground",
  string: "text-(--le-ok)",
  comment: "text-(--le-faint) italic",
  number: "text-(--le-focus-blue)",
  fn: "text-foreground underline decoration-(--le-edge-strong) underline-offset-2",
  type: "text-(--le-muted)",
}

function CodeToken({
  kind,
  className,
  ...props
}: React.ComponentProps<"span"> & { kind: CodeTokenKind }) {
  return <span data-slot="code-token" className={cn(codeTokenClasses[kind], className)} {...props} />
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
  filename?: string
  language?: string
  copyable?: boolean
  size?: "sm" | "default"
}) {
  const [copied, setCopied] = React.useState(false)

  function copy() {
    const text = code ?? (typeof children === "string" ? children : "")
    if (!text) return
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div
      data-slot="code-block"
      className={cn("le-ring-card overflow-hidden rounded-[14px] bg-(--le-code) font-le-mono", className)}
      {...props}
    >
      {(filename || language || copyable) && (
        <div className="flex h-[38px] items-center justify-between gap-[10px] border-b border-(--le-hair) bg-card px-[14px] font-le-sans">
          <div className="flex min-w-0 items-center gap-[8px]">
            {filename && (
              <span className="truncate font-le-mono text-[12px] text-foreground">{filename}</span>
            )}
            {language && (
              <span className="rounded-[6px] bg-(--le-wash) px-[6px] py-[1px] font-le-mono text-[11px] text-(--le-muted)">
                {language}
              </span>
            )}
          </div>
          {copyable && (
            <button
              type="button"
              onClick={copy}
              className="le-outline-btn le-press h-[26px] cursor-pointer rounded-[7px] px-[8px] text-[12px]"
            >
              {copied ? <CheckIcon className="size-[12px]" /> : <CopyIcon className="size-[12px]" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          )}
        </div>
      )}
      <pre
        className={cn(
          "le-figure overflow-x-auto leading-[20px] text-foreground",
          size === "sm" ? "px-[14px] py-[10px] text-[12px]" : "px-[16px] py-[14px] text-[12.5px]"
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
