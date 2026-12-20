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
 * ChatAttachment · Helve Foundry
 * Flat 2px .ha-specimen file chip (46px tall) or 64px square thumbnail with 0px icon tray, 11px .ha-meta size line,
 * 3px cadmium upload bar, and crisp square remove trigger.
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
        className={cn("flex flex-wrap items-end gap-[8px]", className)}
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
        "grid shrink-0 cursor-pointer place-items-center rounded-(--ha-ctl-r) outline-none transition-colors duration-(--ha-quick) focus-visible:outline-2 focus-visible:outline-primary [&_svg]:size-[12px] [&_svg]:stroke-[2]",
        variant === "image"
          ? "absolute top-[4px] right-[4px] size-[20px] bg-foreground text-background opacity-0 group-hover/attachment:opacity-100 group-focus-within/attachment:opacity-100 pointer-coarse:opacity-100"
          : "size-[22px] text-(--ha-dim) hover:bg-foreground hover:text-background"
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
      className="absolute inset-x-0 bottom-0 h-[3px] bg-(--ha-well)"
    >
      <span className="block h-full bg-primary transition-[width] duration-(--ha-medium) ease-ha motion-reduce:transition-none" style={{ width: `${pct}%` }} />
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
          "ha-callout-plate group/attachment relative size-[64px] shrink-0 overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) shadow-none",
          error && "border-destructive border-t-destructive",
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className={cn("size-full object-cover", uploading && "opacity-45")} />
        ) : (
          <span className="grid size-full place-items-center text-(--ha-dim) [&_svg]:stroke-[1.5]">
            <Icon aria-hidden className="size-[20px]" />
          </span>
        )}
        {uploading && (
          <span className="ha-num absolute inset-0 grid place-items-center font-ha-mono text-[11px] font-semibold text-foreground">{pct}%</span>
        )}
        {error && (
          <span className="absolute inset-0 grid place-items-center bg-card/80 text-destructive" title={typeof error === "string" ? error : undefined}>
            <CircleAlertIcon aria-label="Upload failed" className="size-[16px]" strokeWidth={1.5} />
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
        "ha-callout-plate group/attachment relative flex h-[48px] max-w-[260px] min-w-0 shrink-0 items-center gap-[10px] overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card pr-[8px] pl-[8px] font-ha-sans shadow-none",
        error && "border-destructive border-t-destructive",
        !onRemove && "pr-[12px]",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "ha-badge-cell grid size-[30px] shrink-0 place-items-center overflow-hidden rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) text-foreground [&_svg]:size-[15px] [&_svg]:stroke-[1.5]",
          error && "border-destructive/45 bg-(--ha-err-bg) text-destructive"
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
      <span className="grid min-w-0 flex-1 gap-[3px]">
        <span data-slot="chat-attachment-name" className="truncate font-ha-sans text-[13px] leading-none font-semibold text-foreground">
          {name}
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn("ha-meta ha-num truncate font-ha-mono text-[10px]", error ? "text-destructive" : "text-(--ha-dim)")}
        >
          {error ?? (uploading ? `${pct}%${sizeText ? ` · ${sizeText}` : ""}` : [ext ? `[${ext}]` : "", sizeText].filter(Boolean).join(" "))}
        </span>
      </span>
      {remove}
      {bar}
    </div>
  )
}

export { ChatAttachments, ChatAttachment, fileKind, formatBytes }
