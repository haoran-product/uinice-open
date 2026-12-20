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
 * ChatAttachment · Terracotta Linen
 * Manuscript and citation attachment tiles built on `.tl-frame` with `.tl-folio-chip` file thumbnails,
 * tabular monospace byte sizes, crimson error borders, and a 3px `.tl-folio-meter` upload bar.
 *   <ChatAttachments>
 *     <ChatAttachment name="issue-42-footnotes.csv" size={48213} onRemove={() => …} />
 *     <ChatAttachment variant="image" name="galley-proof.png" src={url} />
 *     <ChatAttachment name="winter-essay.pdf" size={1260000} progress={42} />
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
        className={cn("flex flex-wrap items-end gap-(--tl-gap-sm)", className)}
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
        "tl-focus grid shrink-0 cursor-pointer place-items-center outline-none [&_svg]:size-[13px] [&_svg]:stroke-[1.75]",
        variant === "image"
          ? "absolute top-[4px] right-[4px] size-[20px] rounded-(--tl-r-tag) bg-foreground text-background opacity-0 group-hover/attachment:opacity-100 group-focus-within/attachment:opacity-100 pointer-coarse:opacity-100"
          : "size-[24px] rounded-(--tl-r-tag) text-(--tl-ink-3) hover:bg-(--tl-stone) hover:text-foreground"
      )}
    >
      <XIcon aria-hidden />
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
      className="tl-folio-meter absolute inset-x-0 bottom-0 h-[3px] rounded-none"
    >
      <span
        className="block h-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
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
          "tl-folio-well group/attachment relative size-[64px] shrink-0 overflow-hidden",
          error && "border-(--tl-danger-border)",
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className={cn("size-full object-cover", uploading && "opacity-50")} />
        ) : (
          <span className="grid size-full place-items-center text-(--tl-ink-3) [&_svg]:stroke-[1.5]">
            <Icon aria-hidden className="size-[20px]" />
          </span>
        )}
        {uploading && (
          <span className="tl-editorial-caption absolute inset-0 grid place-items-center text-foreground">
            {pct}%
          </span>
        )}
        {error && (
          <span
            className="absolute inset-0 grid place-items-center bg-card/85 text-(--tl-danger-ink)"
            title={typeof error === "string" ? error : undefined}
          >
            <CircleAlertIcon aria-label="Upload failed" className="size-[18px] stroke-[1.5]" />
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
        "tl-frame group/attachment relative flex h-[46px] max-w-[248px] min-w-0 shrink-0 items-center gap-[10px] overflow-hidden pr-[8px] pl-[8px]",
        error && "border-(--tl-danger-border)",
        !onRemove && "pr-[12px]",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "tl-folio-chip size-[32px] shrink-0 justify-center overflow-hidden bg-(--tl-linen) text-(--tl-ink-2) [&_svg]:size-[16px] [&_svg]:stroke-[1.5]",
          error && "border-(--tl-danger-border) bg-(--tl-danger-soft) text-(--tl-danger-ink)"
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
      <span className="grid min-w-0 flex-1 leading-[1.35]">
        <span data-slot="chat-attachment-name" className="truncate text-(length:--tl-text-sm) font-medium text-foreground">
          {name}
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn(
            "tl-editorial-caption truncate text-(length:--tl-text-xs)",
            error && "text-(--tl-danger-ink)"
          )}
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
