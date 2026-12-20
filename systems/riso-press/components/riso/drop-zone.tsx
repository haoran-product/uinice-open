"use client"

import * as React from "react"
import { ArrowDownToLineIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * DropZone · Riso Press
 * Perforated crop-cut proof tray: 2px dashed ink frame over a 6px halftone screen, 38px square icon stamp,
 * 11px mono +18% title, and 10px .dr-folio hint. Dragging locks solid drum-1 border with a 2px blue plate.
 * <DropZone accept=".pdf,image/*" maxSize={10 * 1024 * 1024} onFiles={upload} />
 */

type DropZoneRejection = { file: File; reason: "type" | "size" }

function formatFileBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return `${+(bytes / 1024 / 1024).toFixed(1)} MB`
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`
  return `${bytes} B`
}

function fileMatches(file: File, accept?: string) {
  if (!accept) return true
  const filename = file.name.toLowerCase()
  const mime = file.type.toLowerCase()
  return accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith(".")) return filename.endsWith(rule)
      if (rule.endsWith("/*")) return mime.startsWith(rule.slice(0, -1))
      return mime === rule
    })
}

function DropZone({
  className,
  onFiles,
  onReject,
  accept,
  maxSize,
  multiple = true,
  disabled = false,
  icon,
  title = "Drop files or browse",
  hint,
  name,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "onDrop"> & {
  /** Called with accepted files passing `accept` and `maxSize`. */
  onFiles?: (files: File[]) => void
  /** Called with rejected files and rejection reasons. */
  onReject?: (rejections: DropZoneRejection[]) => void
  /** Standard `<input accept>` pattern. */
  accept?: string
  /** Maximum file size in bytes. */
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  icon?: React.ReactNode
  title?: React.ReactNode
  /** Folio hint line beneath the title. */
  hint?: React.ReactNode
  /** Form field name for the hidden input. */
  name?: string
}) {
  const fileRef = React.useRef<HTMLInputElement>(null)
  const dragDepth = React.useRef(0)
  const [over, setOver] = React.useState(false)
  const [rejectionMsg, setRejectionMsg] = React.useState<string | null>(null)
  const hintId = React.useId()

  const ingest = (list: FileList | null) => {
    if (!list || disabled) return
    const batch = Array.from(list).slice(0, multiple ? undefined : 1)
    const ok: File[] = []
    const bad: DropZoneRejection[] = []
    for (const f of batch) {
      if (!fileMatches(f, accept)) bad.push({ file: f, reason: "type" })
      else if (maxSize != null && f.size > maxSize) bad.push({ file: f, reason: "size" })
      else ok.push(f)
    }
    if (bad.length) {
      const head = bad[0]
      setRejectionMsg(
        head.reason === "size" && maxSize != null
          ? `${head.file.name} exceeds ${formatFileBytes(maxSize)}`
          : `${head.file.name} is not an accepted file type`
      )
      onReject?.(bad)
    } else {
      setRejectionMsg(null)
    }
    if (ok.length) onFiles?.(ok)
  }

  const browse = () => {
    if (!disabled) fileRef.current?.click()
  }

  const sizeNote = maxSize != null ? `Up to ${formatFileBytes(maxSize)}` : null

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-describedby={hintId}
      data-slot="drop-zone"
      data-dragging={over || undefined}
      data-disabled={disabled || undefined}
      data-invalid={rejectionMsg ? true : undefined}
      onClick={browse}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          browse()
        }
      }}
      onDragEnter={(event) => {
        event.preventDefault()
        if (disabled) return
        dragDepth.current += 1
        setOver(true)
      }}
      onDragOver={(event) => {
        event.preventDefault()
        event.dataTransfer.dropEffect = disabled ? "none" : "copy"
      }}
      onDragLeave={() => {
        dragDepth.current = Math.max(0, dragDepth.current - 1)
        if (dragDepth.current === 0) setOver(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        dragDepth.current = 0
        setOver(false)
        ingest(event.dataTransfer.files)
      }}
      className={cn(
        "dr-halftone grid w-full cursor-pointer justify-items-center gap-[8px] rounded-none border-2 border-dashed border-(--dr-rule) bg-card p-[18px] text-center transition-[border-color,background-color,box-shadow] duration-(--dr-quick) ease-dr outline-none hover:border-solid hover:border-(--dr-ink-blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) data-disabled:cursor-not-allowed data-disabled:opacity-40 data-dragging:border-solid data-dragging:border-primary data-dragging:bg-(--dr-pink-soft) data-dragging:shadow-[2px_2px_0_0_var(--dr-ink-blue)] data-invalid:border-destructive motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <span
        data-slot="drop-zone-icon"
        className="grid size-(--dr-ctl-h) place-items-center rounded-none border-2 border-(--dr-rule) bg-card text-primary [&_svg:not([class*='size-'])]:size-[16px]"
      >
        {icon ?? <ArrowDownToLineIcon />}
      </span>
      <span data-slot="drop-zone-title" className="font-dr-mono text-[11px] font-bold tracking-[0.18em] text-foreground uppercase">
        {title}
      </span>
      <span
        id={hintId}
        data-slot="drop-zone-hint"
        aria-live="polite"
        className={cn("dr-folio text-muted-foreground", rejectionMsg && "text-destructive")}
      >
        {rejectionMsg ?? hint ?? sizeNote}
      </span>
      <input
        ref={fileRef}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden
        className="sr-only"
        onClick={(event) => event.stopPropagation()}
        onChange={(event) => {
          ingest(event.currentTarget.files)
          if (!name) event.currentTarget.value = ""
        }}
      />
    </div>
  )
}

export { DropZone, type DropZoneRejection }
