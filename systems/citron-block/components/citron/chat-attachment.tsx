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
 * ChatAttachment · Citron Block
 * Calibrated to Citron Block's attachment spec: chip = 56px tall 2px-bordered block (`cb-block`) with a
 * 40×40px bordered media tile, bold title, tabular mono meta line, and 4px citron upload bar;
 * image = 68×68px bordered block tile with solid black remove square on hover.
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
        className={cn("flex flex-wrap items-end gap-[10px]", className)}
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
        "cb-frame grid shrink-0 cursor-pointer place-items-center transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-foreground [&_svg]:size-[12px]",
        variant === "image"
          ? "absolute top-[4px] right-[4px] size-[22px] bg-ink text-paper opacity-0 group-focus-within/attachment:opacity-100 group-hover/attachment:opacity-100 pointer-coarse:opacity-100"
          : "size-[24px] bg-paper-alt text-ink hover:bg-destructive hover:text-destructive-foreground"
      )}
    >
      <XIcon aria-hidden strokeWidth={2.5} />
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
      className="absolute inset-x-0 bottom-0 h-[4px] border-t border-border bg-paper-deep"
    >
      <span
        className="block h-full bg-primary transition-[width] duration-200 ease-cb motion-reduce:transition-none"
        style={{ width: `${pct}%` }}
      />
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
          "group/attachment cb-block relative size-[68px] shrink-0 overflow-hidden bg-paper-alt",
          error && "border-destructive",
          className
        )}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={name}
            className={cn("size-full object-cover", uploading && "opacity-45")}
          />
        ) : (
          <span className="grid size-full place-items-center text-ink-dim">
            <Icon aria-hidden className="size-[22px]" />
          </span>
        )}
        {uploading && (
          <span className="absolute inset-0 grid place-items-center font-cb-mono text-[12px] font-bold text-ink tabular-nums">
            {pct}%
          </span>
        )}
        {error && (
          <span
            className="absolute inset-0 grid place-items-center bg-(--cb-err-tint) text-destructive"
            title={typeof error === "string" ? error : undefined}
          >
            <CircleAlertIcon aria-label="Upload failed" className="size-[18px]" strokeWidth={2.4} />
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
        "group/attachment cb-block relative flex h-[56px] max-w-[260px] min-w-0 shrink-0 items-center gap-[8px] overflow-hidden bg-card px-[10px] py-[8px]",
        error && "border-destructive",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "cb-frame grid size-[40px] shrink-0 place-items-center overflow-hidden bg-paper-alt text-ink [&_svg]:size-[18px]",
          error && "bg-(--cb-err-tint) text-destructive"
        )}
      >
        {error ? (
          <CircleAlertIcon strokeWidth={2.2} />
        ) : src ? (
          <img src={src} alt="" className="size-full object-cover" />
        ) : (
          <Icon />
        )}
      </span>
      <span className="grid min-w-0 flex-1 gap-[2px] leading-[16px]">
        <span
          data-slot="chat-attachment-name"
          className="truncate text-[13px] font-bold text-ink"
        >
          {name}
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn(
            "truncate font-cb-mono text-[11px] uppercase tabular-nums",
            error ? "font-bold text-destructive" : "text-ink-dim"
          )}
        >
          {error ??
            (uploading
              ? `${pct}%${sizeText ? ` · ${sizeText}` : ""}`
              : [ext, sizeText].filter(Boolean).join(" · "))}
        </span>
      </span>
      {remove}
      {bar}
    </div>
  )
}

export { ChatAttachments, ChatAttachment, fileKind, formatBytes }
