"use client"

import * as React from "react"
import { ArrowDownToLineIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * DropZone · Citron Block
 * Neo-brutal upload slab: 2px dashed black border, 5px corners, 24px padding, 4px hard shadow, framed 40px citron
 * icon tile and bold title. Flips to solid citron with solid 2px border while dragging files over it.
 */

type DropZoneRejection = { file: File; reason: "type" | "size" }

function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return `${+(bytes / 1024 / 1024).toFixed(1)} MB`
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`
  return `${bytes} B`
}

function matchesAccept(file: File, accept?: string) {
  if (!accept) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith(".")) return name.endsWith(rule)
      if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1))
      return type === rule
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
  /** Called with the files that passed `accept` and `maxSize`. */
  onFiles?: (files: File[]) => void
  /** Called with the files that were turned away and why. */
  onReject?: (rejections: DropZoneRejection[]) => void
  /** Same syntax as <input accept>: ".pdf", "image/*", "application/pdf". */
  accept?: string
  /** Max size per file, in bytes. */
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  icon?: React.ReactNode
  title?: React.ReactNode
  /** Second line. Defaults to the max size when set. */
  hint?: React.ReactNode
  /** Name for the hidden file input, if the zone sits inside a <form>. */
  name?: string
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const depth = React.useRef(0)
  const [dragging, setDragging] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const hintId = React.useId()

  const handleFiles = (list: FileList | null) => {
    if (!list || disabled) return
    const files = Array.from(list).slice(0, multiple ? undefined : 1)
    const accepted: File[] = []
    const rejected: DropZoneRejection[] = []
    for (const file of files) {
      if (!matchesAccept(file, accept)) rejected.push({ file, reason: "type" })
      else if (maxSize != null && file.size > maxSize) rejected.push({ file, reason: "size" })
      else accepted.push(file)
    }
    if (rejected.length) {
      const first = rejected[0]
      setError(
        first.reason === "size" && maxSize != null
          ? `${first.file.name} is over ${formatBytes(maxSize)}`
          : `${first.file.name} is not an accepted file type`
      )
      onReject?.(rejected)
    } else {
      setError(null)
    }
    if (accepted.length) onFiles?.(accepted)
  }

  const open = () => {
    if (!disabled) inputRef.current?.click()
  }

  const defaultHint = maxSize != null ? `Up to ${formatBytes(maxSize)}` : null

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-describedby={hintId}
      data-slot="drop-zone"
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      data-invalid={error ? true : undefined}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          open()
        }
      }}
      onDragEnter={(event) => {
        event.preventDefault()
        if (disabled) return
        depth.current += 1
        setDragging(true)
      }}
      onDragOver={(event) => {
        event.preventDefault()
        event.dataTransfer.dropEffect = disabled ? "none" : "copy"
      }}
      onDragLeave={() => {
        depth.current = Math.max(0, depth.current - 1)
        if (depth.current === 0) setDragging(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        depth.current = 0
        setDragging(false)
        handleFiles(event.dataTransfer.files)
      }}
      className={cn(
        "cb-sink grid w-full cursor-pointer justify-items-center gap-[8px] rounded-(--cb-radius) border-2 border-dashed border-border bg-card p-[24px] text-center text-[12px] leading-[16px] font-medium text-ink-dim shadow-cb-block outline-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 data-dragging:border-solid data-dragging:bg-primary data-dragging:text-primary-foreground data-invalid:border-destructive data-invalid:bg-(--cb-err-tint) [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[20px]",
        className
      )}
      {...props}
    >
      <span data-slot="drop-zone-icon" className="cb-frame grid size-(--cb-h) place-items-center bg-primary text-primary-foreground shadow-cb-tight">
        {icon ?? <ArrowDownToLineIcon />}
      </span>
      <span data-slot="drop-zone-title" className="text-[14px] leading-[20px] font-bold text-foreground">
        {title}
      </span>
      <span
        id={hintId}
        data-slot="drop-zone-hint"
        aria-live="polite"
        className={cn("font-cb-mono text-[11px] uppercase", error && "font-bold text-destructive")}
      >
        {error ?? hint ?? defaultHint}
      </span>
      <input
        ref={inputRef}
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
          handleFiles(event.currentTarget.files)
          if (!name) event.currentTarget.value = ""
        }}
      />
    </div>
  )
}

export { DropZone, type DropZoneRejection }
