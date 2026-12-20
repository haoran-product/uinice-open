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
 * ChatAttachment · Cyanotype Plan
 * Blueprint file specimen node: chip = 42px .hb-node with 30px well icon badge, extension tag, and mono size
 * readout; image = 72px .hb-grid framed blueprint thumbnail. Upload progress draws a 3px primary scale bar along
 * the bottom edge; error locks a crimson perimeter border.
 *   <ChatAttachments><ChatAttachment name="blueprint-rev2.pdf" size={1260000} onRemove={() => …} /></ChatAttachments>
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
        className={cn("flex flex-wrap items-end gap-(--hb-gap-tight)", className)}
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
        "hb-press grid shrink-0 cursor-pointer place-items-center rounded-(--hb-r-ctl) outline-none transition-colors duration-(--hb-quick) ease-(--hb-ease) focus-visible:outline-[1.5px] focus-visible:outline-primary [&_svg]:size-[12px]",
        variant === "image"
          ? "hb-plate absolute top-[5px] end-[5px] size-[22px] opacity-0 group-hover/attachment:opacity-100 group-focus-within/attachment:opacity-100 pointer-coarse:opacity-100"
          : "hb-tool size-[24px] border-transparent bg-transparent text-(--hb-ink-dim) hover:border-(--hb-hair) hover:bg-(--hb-well) hover:text-foreground"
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
      className="absolute inset-x-0 bottom-0 h-[3px] bg-(--hb-well-deep)"
    >
      <span className="block h-full bg-primary transition-[width] duration-(--hb-medium) ease-(--hb-ease) motion-reduce:transition-none" style={{ width: `${pct}%` }} />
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
          "hb-zone hb-grid group/attachment relative size-[74px] shrink-0 overflow-hidden bg-(--hb-well) p-[2px]",
          error && "border-destructive",
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={name} className={cn("size-full rounded-(--hb-r-ctl) object-cover", uploading && "opacity-45")} />
        ) : (
          <span className="grid size-full place-items-center text-(--hb-ink-dim)">
            <Icon aria-hidden className="size-[20px] stroke-[1.5]" />
          </span>
        )}
        {uploading && (
          <span className="hb-coord absolute inset-0 grid place-items-center font-semibold text-foreground">
            {pct}%
          </span>
        )}
        {error && (
          <span className="absolute inset-0 grid place-items-center bg-card/85 text-destructive" title={typeof error === "string" ? error : undefined}>
            <CircleAlertIcon aria-label="Upload failed" className="size-[16px] stroke-[1.5]" />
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
        "hb-node group/attachment relative flex h-(--hb-h-ctl) max-w-[264px] min-w-0 shrink-0 items-center gap-(--hb-gap-item) overflow-hidden pe-(--hb-gap-item) ps-[6px]",
        !onRemove && "pe-(--hb-pad-zone)",
        error && "border-destructive",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "hb-tool grid size-(--hb-h-sm) shrink-0 place-items-center overflow-hidden bg-(--hb-well) text-(--hb-brand-text) [&_svg]:size-[15px] [&_svg]:stroke-[1.5]",
          error && "border-destructive/45 bg-(--hb-danger-bg) text-destructive"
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
        <span data-slot="chat-attachment-name" className="truncate font-hb-sans text-[13px] font-semibold text-foreground">
          {name}
        </span>
        <span
          data-slot="chat-attachment-meta"
          className={cn("hb-coord truncate", error ? "text-destructive" : "text-(--hb-ink-dim)")}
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
