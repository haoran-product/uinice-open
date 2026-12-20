"use client"

/**
 * RichTextEditor · Linen Echo
 * 16px optical-ring narration script editor (.le-ring-card) with a compact 38px hairline toolbar,
 * 28px 8px-radius formatting triggers, and Fragment Mono character/duration counter footer.
 */

import * as React from "react"
import { Toolbar } from "@base-ui/react/toolbar"
import { BoldIcon, CodeIcon, ItalicIcon, ListIcon, QuoteIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function RichTextEditor({
  className,
  value: controlled,
  defaultValue = "",
  onChange,
  placeholder = "Compose exhibition script copy, pronunciation cues, or gallery notes...",
  maxLength,
  disabled = false,
  minHeight = 160,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  placeholder?: string
  maxLength?: number
  disabled?: boolean
  minHeight?: number
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const text = controlled ?? internal
  const areaRef = React.useRef<HTMLTextAreaElement>(null)

  function update(next: string) {
    if (controlled === undefined) setInternal(next)
    onChange?.(next)
  }

  function wrap(before: string, after = before) {
    const el = areaRef.current
    if (!el || disabled) return
    const start = el.selectionStart
    const end = el.selectionEnd
    const selected = text.slice(start, end)
    const next = `${text.slice(0, start)}${before}${selected || "text"}${after}${text.slice(end)}`
    update(next)
  }

  return (
    <div
      data-slot="rich-text-editor"
      className={cn(
        "le-ring-card le-focus flex w-full flex-col overflow-hidden rounded-[16px] font-le-sans",
        disabled && "opacity-50",
        className
      )}
      {...props}
    >
      <Toolbar.Root className="flex h-[40px] items-center gap-[4px] border-b border-(--le-hair) bg-(--le-rail) px-[10px]">
        {[
          { label: "Bold", icon: BoldIcon, onClick: () => wrap("**") },
          { label: "Italic", icon: ItalicIcon, onClick: () => wrap("_") },
          { label: "Inline code", icon: CodeIcon, onClick: () => wrap("`") },
          { label: "Bullet list", icon: ListIcon, onClick: () => wrap("\n- ", "") },
          { label: "Curator note", icon: QuoteIcon, onClick: () => wrap("\n> ", "") },
        ].map((item) => {
          const Icon = item.icon
          return (
            <Toolbar.Button
              key={item.label}
              type="button"
              disabled={disabled}
              aria-label={item.label}
              onClick={item.onClick}
              className="le-press inline-flex size-[28px] cursor-pointer items-center justify-center rounded-[7px] text-(--le-muted) transition-colors duration-[75ms] hover:bg-(--le-wash) hover:text-foreground"
            >
              <Icon className="size-[14px]" />
            </Toolbar.Button>
          )
        })}
      </Toolbar.Root>
      <textarea
        ref={areaRef}
        value={text}
        disabled={disabled}
        maxLength={maxLength}
        onChange={(e) => update(e.target.value)}
        placeholder={placeholder}
        style={{ minHeight }}
        className="w-full resize-y bg-transparent px-[16px] py-[14px] font-le-sans text-[14px] leading-[22px] text-foreground placeholder:text-(--le-faint) focus:outline-none"
      />
      <div className="flex items-center justify-between border-t border-(--le-hair) px-[14px] py-[8px] text-[12px] text-(--le-faint)">
        <span>Markdown cues supported</span>
        <span className="le-figure font-le-mono">
          {text.length}
          {maxLength ? ` / ${maxLength}` : " chars"}
        </span>
      </div>
    </div>
  )
}

export { RichTextEditor }
