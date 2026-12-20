"use client"

import * as React from "react"
import {
  CircleAlertIcon,
  FileArchiveIcon,
  FileAudioIcon,
  FileCodeIcon,
  FileIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  FileVideoIcon,
  ImageIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * ChatAttachment · Carbon Edge
 * Sharp 0px Carbon file attachment tile (`48px` height `.ce-tile-raised` chip with 1px `--ce-rule` border, or `64px` square image tile).
 * Uploading renders a sharp 3px IBM Blue progress bar along the bottom edge; error switches to a Carbon Red tinted tile (`--ce-danger-tint`)
 * with a full 1px `border-destructive` perimeter frame. Remove button is a crisp 0px square with `.ce-focus`. Wrap several in ChatAttachments.
 *   <ChatAttachments>
 *     <ChatAttachment name="refunds-week-43.csv" size={48213} onRemove={() => …} />
 *     <ChatAttachment variant="image" name="receipt.png" src={url} />
 *     <ChatAttachment name="invoice.pdf" size={1260000} progress={42} />
 *   </ChatAttachments>
 */
type FileKind = "image" | "video" | "audio" | "sheet" | "code" | "archive" | "text" | "file"

const kindIcon: Record<FileKind, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  image: ImageIcon,
  video: FileVideoIcon,
  audio: FileAudioIcon,
  sheet: FileSpreadsheetIcon,
  code: FileCodeIcon,
  archive: FileArchiveIcon,
  text: FileTextIcon,
  file: FileIcon,
}

const extKind: [RegExp, FileKind][] = [
  [/^(png|jpe?g|gif|webp|avif|svg|heic)$/, "image"],
  [/^(mp4|mov|webm|mkv)$/, "video"],
  [/^(mp3|wav|m4a|ogg|flac)$/, "audio"],
  [/^(csv|tsv|xlsx?|numbers)$/, "sheet"],
  [/^(tsx?|jsx?|json|py|rb|go|rs|java|sql|sh|ya?ml|html|css)$/, "code"],
  [/^(zip|tar|gz|rar|7z)$/, "archive"],
  [/^(pdf|docx?|txt|md|rtf|pages)$/, "text"],
]

function extOf(name: string) {
  const i = name.lastIndexOf(".")
  return i > 0 ? name.slice(i + 1).toLowerCase() : ""
}

/** Picks the icon from the MIME type, then the extension. */
function fileKind(name: string, type?: string): FileKind {
  if (type?.startsWith("image/")) return "image"
  if (type?.startsWith("video/")) return "video"
  if (type?.startsWith("audio/")) return "audio"
  const ext = extOf(name)
  return extKind.find(([re]) => re.test(ext))?.[1] ?? "file"
}

/** 48213 → "47 KB", 1260000 → "1.2 MB". */
function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes < 0) return ""
  const units = ["B", "KB", "MB", "GB"]
  let n = bytes
  let u = 0
  while (n >= 1024 && u < units.length - 1) {
    n /= 1024
    u++
  }
  return `${u === 0 || n >= 10 ? Math.round(n) : n.toFixed(1)} ${units[u]}`
}

const InList = React.createContext(false)

function ChatAttachments({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <InList.Provider value={true}>
      <div
        data-slot="chat-attachments"
        role="list"
        aria-label={props["aria-label"] ?? "Attachments"}
        className={cn("flex flex-wrap items-end gap-2", className)}
        {...props}
      />
    </InList.Provider>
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
}: Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  /** Bytes (formatted for you) or a ready string. */
  size?: number | string
  /** MIME type; the icon falls back to the extension. */
  type?: string
  /** Image URL: a small thumbnail in the chip, the whole tile in variant="image". */
  src?: string
  variant?: "chip" | "image"
  /** 0–100 while uploading. */
  progress?: number
  /** Upload failed: the message replaces the size line. */
  error?: React.ReactNode
  onRemove?: () => void
}) {
  const inList = React.useContext(InList)
  const kind = fileKind(name, type)
  const Icon = kindIcon[kind]
  const uploading = progress != null && progress < 100 && !error
  const pct = Math.max(0, Math.min(100, Math.round(progress ?? 0)))
  const sizeText = typeof size === "number" ? formatBytes(size) : size
  const ext = extOf(name)
  const state = error ? "error" : uploading ? "uploading" : "ready"

  const remove = onRemove ? (
    <button
      type="button"
      data-slot="chat-attachment-remove"
      onClick={onRemove}
      aria-label={`Remove ${name}`}
      title="Remove"
      className={cn(
        "ce-focus grid shrink-0 cursor-pointer place-items-center rounded-none transition-colors duration-100 ease-ce [&_svg]:size-3.5",
        variant === "image"
          ? "absolute top-0 right-0 size-6 bg-(--ce-shell-bg) text-(--ce-shell-fg) opacity-0 group-hover/attachment:opacity-100 group-focus-within/attachment:opacity-100 pointer-coarse:opacity-100"
          : "size-8 text-muted-foreground hover:bg-(--ce-layer-hover) hover:text-foreground"
      )}
    >
      <XIcon aria-hidden strokeWidth={2} />
    </button>
  ) : null

  const bar = uploading ? (
    <span
      data-slot="chat-attachment-progress"
      role="progressbar"
      aria-label={`Uploading ${name}`}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className="absolute inset-x-0 bottom-0 h-[3px] bg-(--ce-rule)"
    >
      <span className="block h-full bg-primary transition-[width] duration-200 ease-ce motion-reduce:transition-none" style={{ width: `${pct}%` }} />
    </span>
  ) : null

  if (variant === "image") {
    return (
      <div
        data-slot="chat-attachment"
        data-variant="image"
        data-state={state}
        role={inList ? "listitem" : undefined}
        title={name}
        className={cn(
          "group/attachment relative size-16 shrink-0 overflow-hidden rounded-none border border-(--ce-rule) bg-(--ce-layer-01)",
          error && "border-destructive bg-(--ce-danger-tint)",
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className={cn("size-full object-cover", uploading && "opacity-50")} />
        ) : (
          <span className="grid size-full place-items-center text-muted-foreground">
            <Icon aria-hidden className="size-5" />
          </span>
        )}
        {uploading && (
          <span className="ce-meta absolute inset-0 grid place-items-center bg-(--ce-layer-01)/75 font-semibold text-foreground">{pct}%</span>
        )}
        {error && (
          <span className="absolute inset-0 grid place-items-center bg-(--ce-danger-tint)/85 text-destructive" title={typeof error === "string" ? error : undefined}>
            <CircleAlertIcon aria-label="Upload failed" className="size-4" />
          </span>
        )}
        {bar}
        {remove}
      </div>
    )
  }

  return (
    <div
      data-slot="chat-attachment"
      data-variant="chip"
      data-state={state}
      role={inList ? "listitem" : undefined}
      className={cn(
        "ce-tile-raised group/attachment relative flex h-(--ce-ctl-lg) max-w-64 min-w-0 shrink-0 items-center gap-3 overflow-hidden rounded-none border border-(--ce-rule) bg-(--ce-layer-02) pl-2 font-ce-sans",
        onRemove ? "pr-1" : "pr-3",
        error && "border-destructive bg-(--ce-danger-tint)",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "grid size-(--ce-ctl-sm) shrink-0 place-items-center overflow-hidden rounded-none border border-(--ce-rule) bg-(--ce-layer-01) text-(--ce-ink-secondary) [&_svg]:size-4",
          error && "border-destructive/40 bg-(--ce-danger-tint) text-destructive"
        )}
      >
        {error ? (
          <CircleAlertIcon />
        ) : src ? (
          <img src={src} alt="" className="size-full object-cover" />
        ) : (
          <Icon />
        )}
      </span>
      <span className="grid min-w-0 flex-1 gap-0.5 leading-4">
        <span data-slot="chat-attachment-name" className="truncate font-ce-sans text-[14px] leading-[18px] font-semibold tracking-[0.16px] text-foreground">
          {name}
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn("ce-meta truncate font-ce-mono text-[11px] leading-[16px] tracking-[0.32px] tabular-nums", error ? "text-destructive" : "text-(--ce-ink-helper)")}
        >
          {error ?? (uploading ? `${pct}%${sizeText ? ` · ${sizeText}` : ""}` : [ext.toUpperCase(), sizeText].filter(Boolean).join(" · "))}
        </span>
      </span>
      {remove}
      {bar}
    </div>
  )
}

export { ChatAttachments, ChatAttachment, fileKind, formatBytes }
