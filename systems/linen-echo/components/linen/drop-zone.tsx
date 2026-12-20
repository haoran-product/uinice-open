"use client"

/**
 * DropZone · Linen Echo
 * 16px-radius dashed-hairline media drop target over #FAFAFA surface with centered 40x40px
 * 12px-radius optical-ring upload tile (.le-tile-40) and crisp drag-active feedback.
 */

import * as React from "react"
import { UploadCloudIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type DropZoneRejection = {
  file: File
  reason: "type" | "size"
}

function formatFileBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function fileMatches(file: File, accept?: string) {
  if (!accept) return true
  const rules = accept.split(",").map((r) => r.trim().toLowerCase()).filter(Boolean)
  if (!rules.length) return true
  const ext = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`
  return rules.some((rule) => {
    if (rule.endsWith("/*")) return file.type.toLowerCase().startsWith(rule.slice(0, -1))
    if (rule.startsWith(".")) return ext === rule
    return file.type.toLowerCase() === rule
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
  title = "Drop audio tracks or scripts here",
  hint,
  name,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  onFiles?: (files: File[]) => void
  onReject?: (rejections: DropZoneRejection[]) => void
  accept?: string
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  icon?: React.ReactNode
  title?: React.ReactNode
  hint?: React.ReactNode
  name?: string
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)

  function handleIncoming(list: FileList | null) {
    if (!list || disabled) return
    const accepted: File[] = []
    const rejected: DropZoneRejection[] = []
    for (const file of Array.from(list)) {
      if (!fileMatches(file, accept)) {
        rejected.push({ file, reason: "type" })
      } else if (maxSize && file.size > maxSize) {
        rejected.push({ file, reason: "size" })
      } else {
        accepted.push(file)
      }
    }
    if (accepted.length) onFiles?.(multiple ? accepted : accepted.slice(0, 1))
    if (rejected.length) onReject?.(rejected)
  }

  return (
    <div
      data-slot="drop-zone"
      data-dragging={dragging || undefined}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault()
          inputRef.current?.click()
        }
      }}
      onDragOver={(e) => {
        e.preventDefault()
        if (!disabled) setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleIncoming(e.dataTransfer.files)
      }}
      className={cn(
        "le-focus flex w-full cursor-pointer flex-col items-center justify-center gap-[10px] rounded-[16px] border border-dashed border-(--le-edge-strong) bg-(--le-rail)/70 px-[20px] py-[28px] text-center font-le-sans transition-[background-color,border-color] duration-[100ms] hover:border-foreground/35 hover:bg-(--le-wash)",
        dragging && "border-foreground bg-(--le-wash)",
        disabled && "pointer-events-none opacity-45",
        className
      )}
      {...props}
    >
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          handleIncoming(e.target.files)
          e.target.value = ""
        }}
      />
      <span className="le-tile-40 text-foreground">
        {icon ?? <UploadCloudIcon className="size-[18px]" />}
      </span>
      <div className="flex flex-col gap-[3px]">
        <div className="text-[14px] leading-[20px] font-medium text-foreground">{title}</div>
        <div className="text-[12px] leading-[16px] tracking-[0.03px] text-(--le-muted)">
          {hint ??
            ([accept && `Formats: ${accept}`, maxSize && `Up to ${formatFileBytes(maxSize)}`]
              .filter(Boolean)
              .join(" · ") ||
              "Click to browse or drag files into the studio")}
        </div>
      </div>
    </div>
  )
}

export { DropZone, type DropZoneRejection }
