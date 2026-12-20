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
 * ChatAttachment · Riso Press
 * A file pasted into the sheet like a clipping. chip = a 46px slip in a 2px ink frame: an ink block with the type
 * icon (or a thumbnail), the name in 11px mono and a 9px "PDF · 1.2 MB" data line; image = a 64px framed plate.
 * `progress` (0–100) prints a 4px drum-1 bar along the foot, `error` turns the frame and block destructive.
 * `onRemove` adds a square × tab. Wrap several in ChatAttachments (10px apart).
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
        "grid flex-none cursor-pointer place-items-center outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) [&_svg]:size-[12px]",
        variant === "image"
          ? "absolute top-0 right-0 size-[23px] bg-foreground text-background invisible group-hover/attachment:visible group-focus-within/attachment:visible pointer-coarse:visible"
          : "w-[30px] border-l border-foreground/40 hover:bg-foreground hover:text-background"
      )}
    >
      <XIcon aria-hidden strokeWidth={2.25} />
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
      className="dr-halftone absolute inset-x-0 bottom-0 h-[4px]"
    >
      <span className="block h-full bg-primary transition-[width] duration-(--dr-medium) motion-reduce:transition-none" style={{ width: `${pct}%` }} />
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
          "group/attachment relative size-[64px] flex-none overflow-hidden border-2 border-(--dr-rule) bg-surface-2 shadow-[2px_2px_0_0_var(--dr-ink-blue)]",
          error && "border-destructive shadow-none",
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className={cn("size-full object-cover", uploading && "grayscale")} />
        ) : (
          <span className="dr-halftone grid size-full place-items-center text-muted-foreground">
            <Icon aria-hidden className="size-[18px]" />
          </span>
        )}
        {uploading && (
          <span className="dr-chip absolute top-[4px] left-[4px] tabular-nums">{pct}%</span>
        )}
        {error && (
          <span className="absolute inset-x-0 bottom-0 grid h-[23px] place-items-center bg-destructive text-background" title={typeof error === "string" ? error : undefined}>
            <CircleAlertIcon aria-label="Upload failed" className="size-[14px]" />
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
        "group/attachment relative flex h-(--dr-ctl-h-lg) max-w-[248px] min-w-0 flex-none items-stretch overflow-hidden border-2 border-(--dr-rule) bg-card",
        error && "border-destructive",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "grid w-[42px] flex-none place-items-center overflow-hidden bg-foreground text-background [&_svg]:size-[16px]",
          error && "bg-destructive"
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
      <span className="grid min-w-0 flex-1 content-center gap-[2px] px-[10px]">
        <span data-slot="chat-attachment-name" className="truncate font-dr-mono text-[11px] leading-[1.3] font-bold">
          {name}
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn("dr-label truncate tabular-nums", error ? "text-destructive" : "text-muted-foreground")}
        >
          {error ?? (uploading ? `${pct}%${sizeText ? ` · ${sizeText}` : ""}` : [ext, sizeText].filter(Boolean).join(" · "))}
        </span>
      </span>
      {remove}
      {bar}
    </div>
  )
}

export { ChatAttachments, ChatAttachment, fileKind, formatBytes }
