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
 * ChatAttachment · Helios HUD
 * Tactical payload chip or square image bay attached to a comms log or command line.
 * chip = 1.5px bracketed frame (.hh-brackets) with cyan-tinted 1px-ruled icon cell,
 * Azeret Mono filename + status readout (`[RDY]` / `[TX]` / `[ERR]`), and LED transfer strip.
 * image = 64px bracketed frame (.hh-brackets, .hh-rail-top) with corner status badge.
 * Usage: <ChatAttachments><ChatAttachment name="ring0.csv" size={48213} onRemove={() => …} /></ChatAttachments>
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

function fileKind(name: string, type?: string): FileKind {
  if (type?.startsWith("image/")) return "image"
  if (type?.startsWith("video/")) return "video"
  if (type?.startsWith("audio/")) return "audio"
  const ext = extOf(name)
  return extKind.find(([re]) => re.test(ext))?.[1] ?? "file"
}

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
        className={cn("flex flex-wrap items-end gap-(--hh-gap-led)", className)}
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
  size?: number | string
  type?: string
  src?: string
  variant?: "chip" | "image"
  progress?: number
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
  const tag = error ? "[ERR]" : uploading ? `[TX ${pct}%]` : "[RDY]"

  const remove = onRemove ? (
    <button
      type="button"
      data-slot="chat-attachment-remove"
      onClick={onRemove}
      aria-label={`Remove ${name}`}
      title="Remove"
      className={cn(
        "hh-press grid shrink-0 cursor-pointer place-items-center rounded-none border-(length:--hh-hair) border-border outline-none transition-colors duration-(--hh-quick) ease-hh focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary [&_svg]:size-3",
        variant === "image"
          ? "absolute top-1 right-1 size-(--hh-ctl-xs) bg-card text-foreground opacity-0 group-hover/attachment:opacity-100 group-focus-within/attachment:opacity-100 hover:border-primary hover:text-(--hh-brand-text) pointer-coarse:opacity-100"
          : "mr-(--hh-gap-led) size-(--hh-ctl-xs) bg-surface-2 text-muted-foreground hover:border-primary hover:bg-soft hover:text-(--hh-brand-text)"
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
      className="absolute inset-x-0 bottom-0 h-(--hh-rail) bg-surface-3"
    >
      <span
        className="hh-led block h-full transition-[width] duration-(--hh-hover) ease-hh [--hh-led-c:var(--primary)] motion-reduce:transition-none"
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
          "hh-brackets hh-rail-top group/attachment relative size-[66px] shrink-0 overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-surface-2 pt-(--hh-rail)",
          error && "border-destructive",
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className={cn("size-full object-cover", uploading && "opacity-50")} />
        ) : (
          <span className="grid size-full place-items-center text-faint">
            <Icon aria-hidden className="size-5" />
          </span>
        )}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute bottom-0 left-0 border-t-(length:--hh-hair) border-r-(length:--hh-hair) border-border bg-card/90 px-1 font-hh-mono text-hh-micro font-bold tracking-[0.06em] uppercase tabular-nums",
            error ? "text-destructive" : "text-(--hh-brand-text)"
          )}
        >
          {ext || "IMG"}
        </span>
        {uploading && (
          <span className="absolute inset-0 grid place-items-center bg-card/75 font-hh-mono text-hh-micro font-bold text-(--hh-brand-text) tabular-nums">
            {pct}%
          </span>
        )}
        {error && (
          <span className="absolute inset-0 grid place-items-center bg-card/85 text-destructive" title={typeof error === "string" ? error : undefined}>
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
        "hh-brackets group/attachment relative flex h-[44px] max-w-[280px] min-w-0 shrink-0 items-center overflow-hidden rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card",
        error && "border-destructive",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "grid size-[40px] shrink-0 place-items-center overflow-hidden border-r-(length:--hh-hair) border-border bg-cyan-soft/45 text-cyan [&_svg]:size-3.5",
          error && "bg-(--hh-danger-soft) text-destructive"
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
      <span className="grid min-w-0 flex-1 gap-0.5 px-(--hh-gap-led) leading-none">
        <span className="flex items-center justify-between gap-(--hh-gap-led)">
          <span data-slot="chat-attachment-name" className="truncate font-hh-mono text-hh-ctl font-semibold tracking-[0.03em] text-foreground">
            {name}
          </span>
          <span
            aria-hidden
            className={cn(
              "shrink-0 font-hh-mono text-hh-micro font-bold tracking-[0.08em] uppercase tabular-nums",
              error ? "text-destructive" : uploading ? "text-(--hh-brand-text)" : "text-success"
            )}
          >
            {tag}
          </span>
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn(
            "truncate font-hh-mono text-hh-micro tracking-[0.06em] uppercase tabular-nums",
            error ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {error ?? (uploading ? `${pct}%${sizeText ? ` // ${sizeText}` : ""}` : [ext, sizeText].filter(Boolean).join(" // "))}
        </span>
      </span>
      {remove}
      {bar}
    </div>
  )
}

export { ChatAttachments, ChatAttachment, fileKind, formatBytes }
