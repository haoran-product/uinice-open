"use client"

/**
 * ChatAttachment · Linen Echo
 * 10px-radius bordered media/script attachment chips and 14px optical-ring cards with
 * 4px progress track and Fragment Mono file-size readouts.
 */

import * as React from "react"
import { FileCode2Icon, FileIcon, FileSpreadsheetIcon, FileTextIcon, ImageIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function extOf(name: string) {
  const dot = name.lastIndexOf(".")
  return dot >= 0 ? name.slice(dot + 1).toLowerCase() : ""
}

function fileKind(name: string, type?: string): "image" | "code" | "sheet" | "doc" | "file" {
  const ext = extOf(name)
  if (type?.startsWith("image/") || ["png", "jpg", "jpeg", "webp", "gif", "svg"].includes(ext)) return "image"
  if (["ts", "tsx", "js", "jsx", "json", "css", "html", "py", "go", "md"].includes(ext)) return "code"
  if (["csv", "xls", "xlsx"].includes(ext)) return "sheet"
  if (["pdf", "doc", "docx", "txt", "rtf"].includes(ext)) return "doc"
  return "file"
}

function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B"
  if (bytes < 1024) return `${bytes} B`
  const units = ["KB", "MB", "GB"]
  let n = bytes / 1024
  let i = 0
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  return `${n.toFixed(n >= 10 ? 0 : 1)} ${units[i]}`
}

function ChatAttachments({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-attachments"
      className={cn("flex flex-wrap items-center gap-[8px]", className)}
      {...props}
    />
  )
}

function ChatAttachment({
  className,
  name,
  size,
  type,
  src,
  variant = "chip",
  progress,
  error,
  onRemove,
  ...props
}: React.ComponentProps<"div"> & {
  name: string
  size?: number
  type?: string
  src?: string
  variant?: "chip" | "card" | "image"
  progress?: number
  error?: string
  onRemove?: () => void
}) {
  const kind = fileKind(name, type)
  const Icon =
    kind === "image"
      ? ImageIcon
      : kind === "code"
        ? FileCode2Icon
        : kind === "sheet"
          ? FileSpreadsheetIcon
          : kind === "doc"
            ? FileTextIcon
            : FileIcon

  if (variant === "image" && src) {
    return (
      <div
        data-slot="chat-attachment"
        data-variant="image"
        className={cn(
          "group relative size-[72px] overflow-hidden rounded-[12px] border border-(--le-edge) bg-(--le-rail)",
          className
        )}
        {...props}
      >
        <img src={src} alt={name} className="size-full object-cover" />
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${name}`}
            className="le-press absolute top-[4px] right-[4px] inline-flex size-[20px] cursor-pointer items-center justify-center rounded-full bg-(--le-ink) text-(--le-canvas)"
          >
            <XIcon className="size-[11px]" />
          </button>
        )}
      </div>
    )
  }

  return (
    <div
      data-slot="chat-attachment"
      data-variant={variant}
      className={cn(
        "relative flex items-center gap-[8px] border border-(--le-edge) bg-card font-le-sans transition-colors duration-[75ms]",
        variant === "card"
          ? "w-[232px] rounded-[14px] p-[10px] shadow-(--le-shadow-tile)"
          : "h-[34px] rounded-[10px] px-[10px]",
        error && "border-(--le-bad)/40 bg-(--le-bad-tint)",
        className
      )}
      {...props}
    >
      {src && kind === "image" ? (
        <img
          src={src}
          alt={name}
          className={cn(
            "shrink-0 object-cover",
            variant === "card" ? "size-[36px] rounded-[8px]" : "size-[20px] rounded-[5px]"
          )}
        />
      ) : (
        <span
          className={cn(
            "inline-flex shrink-0 items-center justify-center bg-(--le-rail) text-(--le-muted)",
            variant === "card" ? "size-[36px] rounded-[8px]" : "size-[22px] rounded-[6px]"
          )}
        >
          <Icon className="size-[14px]" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] leading-[18px] font-medium text-foreground">{name}</div>
        {(size !== undefined || error) && (
          <div
            className={cn(
              "le-figure truncate font-le-mono text-[11px] leading-[14px]",
              error ? "text-(--le-bad)" : "text-(--le-faint)"
            )}
          >
            {error ?? (size !== undefined ? formatBytes(size) : null)}
          </div>
        )}
        {typeof progress === "number" && progress < 100 && (
          <div className="le-slider-track mt-[4px] w-full overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-[150ms]"
              style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
            />
          </div>
        )}
      </div>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${name}`}
          className="le-press inline-flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-(--le-muted) hover:bg-(--le-wash) hover:text-foreground"
        >
          <XIcon className="size-[13px]" />
        </button>
      )}
    </div>
  )
}

export { ChatAttachments, ChatAttachment, fileKind, formatBytes }
