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
 * ChatAttachment · Sage Botanica
 * Botanical leaf-cut file chip (`h-[50px] rounded-[14px] rounded-bl-[20px]`) pairing a 34×34px squircle icon tile
 * in `--sb-leaf` with a right-edge parabolic `.sb-scoop` dismiss bay, or a 68×68px (`rounded-[15px]`) image tile.
 * Progress draws a 3px herbal sage stem; errors shift into warm `--sb-clay` wash with crimson ink.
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

  const remove = onRemove ? (
    <button
      type="button"
      data-slot="chat-attachment-remove"
      onClick={onRemove}
      aria-label={`Remove ${name}`}
      title="Remove"
      className={cn(
        "sb-press grid shrink-0 cursor-pointer place-items-center transition-colors duration-[180ms] ease-(--sb-ease) outline-none focus-visible:outline-[1.5px] focus-visible:outline-ring [&_svg]:size-[13px]",
        variant === "image"
          ? "absolute top-[6px] right-[6px] size-[24px] rounded-[8px] bg-foreground text-background opacity-0 group-hover/attachment:opacity-100 group-focus-within/attachment:opacity-100 pointer-coarse:opacity-100"
          : "sb-scoop h-full w-[34px] rounded-l-[42px] rounded-r-none bg-(--sb-leaf) pl-[4px] text-(--sb-brand-text) hover:bg-(--sb-scoop) hover:text-foreground"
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
      className="absolute inset-x-0 bottom-0 h-[3px] bg-(--sb-leaf)"
    >
      <span
        className="block h-full bg-primary transition-[width] duration-[280ms] ease-(--sb-ease) motion-reduce:transition-none"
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
          "group/attachment relative size-[68px] shrink-0 overflow-hidden rounded-[15px] border border-(--sb-vein) bg-(--sb-dew) shadow-none",
          error && "border-destructive",
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className={cn("size-full object-cover", uploading && "opacity-50")} />
        ) : (
          <span className="grid size-full place-items-center text-(--sb-brand-text)">
            <Icon aria-hidden className="size-[22px] stroke-[1.5]" />
          </span>
        )}
        {uploading && (
          <span className="absolute inset-0 grid place-items-center font-sb-display text-[12px] font-semibold text-foreground tabular-nums">
            {pct}%
          </span>
        )}
        {error && (
          <span
            className="absolute inset-0 grid place-items-center bg-(--sb-clay)/85 text-destructive"
            title={typeof error === "string" ? error : undefined}
          >
            <CircleAlertIcon aria-label="Upload failed" className="size-[18px] stroke-[1.75]" />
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
        "group/attachment relative flex h-[50px] max-w-[260px] min-w-0 shrink-0 items-center gap-[10px] overflow-hidden rounded-[14px] rounded-bl-[20px] border border-(--sb-vein) bg-card pl-[8px] shadow-none",
        !onRemove && "pr-[14px]",
        error && "border-destructive/50 bg-(--sb-clay)/55",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "sb-squircle-mini grid size-[34px] shrink-0 place-items-center overflow-hidden rounded-[10px] bg-(--sb-leaf) text-(--sb-brand-text) [&_svg]:size-[16px] [&_svg]:stroke-[1.5]",
          error && "bg-(--sb-clay) text-destructive"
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
      <span className="grid min-w-0 flex-1 leading-[16px]">
        <span data-slot="chat-attachment-name" className="truncate font-sb-display text-[13px] font-semibold text-foreground">
          {name}
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn(
            "sb-spec-label truncate text-[9px] font-semibold uppercase tracking-[0.06em] tabular-nums",
            error ? "text-destructive" : "text-(--sb-mist)"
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
