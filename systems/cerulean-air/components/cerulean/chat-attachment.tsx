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
 * ChatAttachment · Cerulean Air
 * Measured from Cerulean Air's 14px sunken source rows (.ca-sunken-row): chip renders a 54px sunken sky-mist tile
 * with a 34px floating white icon square (shadow-ca-soft), 11px DM Mono filename, pill extension badge, and 3px cerulean
 * confidence upload bar; image renders a 72px 20px-rounded frame with a frosted percentage badge.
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

const extMap: [RegExp, FileKind][] = [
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
  return extMap.find(([re]) => re.test(ext))?.[1] ?? "file"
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

const GroupCtx = React.createContext(false)

function ChatAttachments({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <GroupCtx.Provider value={true}>
      <div
        data-slot="chat-attachments"
        role="list"
        aria-label={props["aria-label"] ?? "Attachments"}
        className={cn("flex flex-wrap items-end gap-[10px]", className)}
        {...props}
      />
    </GroupCtx.Provider>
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
  const inList = React.useContext(GroupCtx)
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
        "ca-press grid shrink-0 cursor-pointer place-items-center rounded-full outline-none transition-colors focus-visible:outline-[1.5px] focus-visible:outline-ring [&_svg]:size-[12px]",
        variant === "image"
          ? "ca-ink absolute top-[6px] right-[6px] size-[22px] opacity-0 group-hover/attachment:opacity-100 group-focus-within/attachment:opacity-100 pointer-coarse:opacity-100"
          : "size-[24px] bg-card/80 text-(--ca-muted-2) hover:bg-card hover:text-foreground"
      )}
    >
      <XIcon aria-hidden strokeWidth={1.75} />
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
      className="ca-confidence-track absolute inset-x-[10px] bottom-[4px] h-[3px]"
    >
      <span className="block h-full rounded-full bg-primary transition-[width] duration-300 ease-ca motion-reduce:transition-none" style={{ width: `${pct}%` }} />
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
          "group/attachment relative size-[72px] shrink-0 overflow-hidden rounded-[20px] bg-(--ca-sunken)",
          error && "outline-[1.5px] outline-destructive",
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className={cn("size-full object-cover", uploading && "opacity-50")} />
        ) : (
          <span className="grid size-full place-items-center text-(--ca-muted-2)">
            <Icon aria-hidden className="size-[22px]" />
          </span>
        )}
        {uploading && (
          <span className="ca-dock absolute inset-x-[10px] top-1/2 -translate-y-1/2 justify-center px-[6px] py-[2px] font-ca-display text-[11px] font-medium text-foreground tabular-nums">
            {pct}%
          </span>
        )}
        {error && (
          <span className="absolute inset-0 grid place-items-center bg-(--ca-down-tint)/85 text-(--ca-down)" title={typeof error === "string" ? error : undefined}>
            <CircleAlertIcon aria-label="Upload failed" className="size-[18px]" />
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
        "ca-sunken-row group/attachment relative flex h-[54px] max-w-[272px] min-w-0 shrink-0 items-center gap-[10px] overflow-hidden px-[10px]",
        error && "bg-(--ca-down-tint)",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "ca-tile-btn grid size-[34px] shrink-0 place-items-center overflow-hidden bg-card text-foreground shadow-ca-soft [&_svg]:size-[16px] [&_svg]:stroke-[1.35]",
          error && "bg-(--ca-down-tint) text-(--ca-down) shadow-none"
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
      <span className="grid min-w-0 flex-1 gap-[3px] leading-tight">
        <span data-slot="chat-attachment-name" className="truncate font-ca-mono text-[11px] text-foreground">
          {name}
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn("flex items-center gap-[6px] truncate text-[11px] tabular-nums", error ? "text-(--ca-down)" : "text-(--ca-muted-2)")}
        >
          {error ?? (
            <>
              {ext && <span className="ca-micro rounded-full bg-card px-[6px] py-[1px] uppercase">{ext}</span>}
              <span>{uploading ? `${pct}%${sizeText ? ` · ${sizeText}` : ""}` : sizeText}</span>
            </>
          )}
        </span>
      </span>
      {remove}
      {bar}
    </div>
  )
}

export { ChatAttachments, ChatAttachment, fileKind, formatBytes }
