"use client"

import * as React from "react"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import {
  BoldIcon,
  CodeIcon,
  Heading2Icon,
  ItalicIcon,
  Link2Icon,
  ListIcon,
  ListOrderedIcon,
  QuoteIcon,
  Redo2Icon,
  StrikethroughIcon,
  Undo2Icon,
} from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * RichTextEditor · Terracotta Linen
 * 10px .tl-frame document editor bounded by a 0.5px 30%-ink hairline with a 44px warm linen formatting bar
 * (28px 6px-radius 1.5-stroke tool buttons, 0.5px vertical hairlines) and 16px-padded 1.4-leading writing surface.
 */
type Mark = "bold" | "italic" | "strikeThrough" | "insertUnorderedList" | "insertOrderedList"
type Block = "h2" | "blockquote" | "pre"

const MARKS: Mark[] = ["bold", "italic", "strikeThrough", "insertUnorderedList", "insertOrderedList"]

function safeUrl(raw: string) {
  const url = raw.trim()
  if (!url) return ""
  if (/^(https?:|mailto:)/i.test(url) || url.startsWith("/") || url.startsWith("#")) return url
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return null
  return `https://${url}`
}

function RichTextEditor({
  className,
  value,
  defaultValue,
  onChange,
  placeholder,
  maxLength,
  disabled = false,
  minHeight = 132,
  "aria-label": ariaLabel = "Text editor",
  "aria-labelledby": ariaLabelledby,
}: {
  className?: string
  /** Controlled HTML. */
  value?: string
  defaultValue?: string
  onChange?: (html: string) => void
  placeholder?: string
  /** Shows "count / max" in mono and turns crimson past it (typing is not blocked). */
  maxLength?: number
  disabled?: boolean
  /** Editing area minimum height in px. */
  minHeight?: number
  "aria-label"?: string
  "aria-labelledby"?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const saved = React.useRef<Range | null>(null)
  const lastHtml = React.useRef<string | null>(null)
  const linkInput = React.useRef<HTMLInputElement>(null)
  const [active, setActive] = React.useState<Record<string, boolean>>({})
  const [count, setCount] = React.useState(0)
  const [blocks, setBlocks] = React.useState(false)
  const [link, setLink] = React.useState<{ url: string; error: boolean } | null>(null)

  const inside = (node: Node | null) => !!node && !!ref.current?.contains(node)

  const measure = React.useCallback(() => {
    const el = ref.current
    if (!el) return
    setCount((el.textContent ?? "").length)
    setBlocks(!!el.querySelector("li,pre,blockquote,h2"))
  }, [])

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const next = value ?? (lastHtml.current === null ? (defaultValue ?? "") : null)
    if (next !== null && next !== el.innerHTML) el.innerHTML = next
    lastHtml.current = el.innerHTML
    measure()
  }, [value, defaultValue, measure])

  const refresh = React.useCallback(() => {
    const sel = document.getSelection()
    if (!sel || !inside(sel.anchorNode)) return
    const state: Record<string, boolean> = {}
    for (const mark of MARKS) state[mark] = document.queryCommandState(mark)
    const block = document.queryCommandValue("formatBlock").toLowerCase()
    for (const b of ["h2", "blockquote", "pre"]) state[b] = block === b
    const anchor = sel.anchorNode instanceof Element ? sel.anchorNode : sel.anchorNode?.parentElement
    state.link = !!anchor?.closest("a") && inside(anchor?.closest("a") ?? null)
    setActive(state)
  }, [])

  React.useEffect(() => {
    document.addEventListener("selectionchange", refresh)
    return () => document.removeEventListener("selectionchange", refresh)
  }, [refresh])

  const emit = () => {
    const el = ref.current
    if (!el) return
    if (!(el.textContent ?? "").trim() && !el.querySelector("img,li,pre,blockquote,h2")) el.innerHTML = ""
    const html = el.innerHTML
    measure()
    if (html === lastHtml.current) return
    lastHtml.current = html
    onChange?.(html)
  }

  const restore = () => {
    const el = ref.current
    if (!el) return
    const fromOutside = document.activeElement !== el
    el.focus()
    const sel = document.getSelection()
    if (sel && saved.current && (fromOutside || !inside(sel.anchorNode))) {
      sel.removeAllRanges()
      sel.addRange(saved.current)
    }
  }

  const exec = (command: string, arg?: string) => {
    if (disabled) return
    restore()
    document.execCommand("defaultParagraphSeparator", false, "p")
    document.execCommand(command, false, arg)
    emit()
    refresh()
  }

  const toggleBlock = (block: Block) => exec("formatBlock", active[block] ? "<p>" : `<${block}>`)

  const openLink = () => {
    if (disabled) return
    const sel = document.getSelection()
    if (sel && sel.rangeCount && inside(sel.anchorNode)) saved.current = sel.getRangeAt(0).cloneRange()
    const anchor = sel?.anchorNode instanceof Element ? sel.anchorNode : sel?.anchorNode?.parentElement
    const a = anchor?.closest("a")
    setLink({ url: a && inside(a) ? (a.getAttribute("href") ?? "") : "", error: false })
    requestAnimationFrame(() => linkInput.current?.focus())
  }

  const applyLink = () => {
    if (!link) return
    const url = safeUrl(link.url)
    if (url === null) return setLink({ ...link, error: true })
    setLink(null)
    restore()
    const sel = document.getSelection()
    if (!url) return exec("unlink")
    if (sel && sel.isCollapsed) {
      const text = link.url.trim()
      document.execCommand("insertText", false, text)
      const node = sel.anchorNode
      if (node && node.nodeType === Node.TEXT_NODE && sel.anchorOffset >= text.length) {
        const range = document.createRange()
        range.setStart(node, sel.anchorOffset - text.length)
        range.setEnd(node, sel.anchorOffset)
        sel.removeAllRanges()
        sel.addRange(range)
      }
    }
    exec("createLink", url)
    sel?.collapseToEnd()
  }

  const runTool = (key: string) => {
    switch (key) {
      case "bold": case "italic": case "undo": case "redo": return exec(key)
      case "strike": return exec("strikeThrough")
      case "h2": return toggleBlock("h2")
      case "ul": return exec("insertUnorderedList")
      case "ol": return exec("insertOrderedList")
      case "quote": return toggleBlock("blockquote")
      case "code": return toggleBlock("pre")
      case "link": return openLink()
    }
  }

  const tools: { key: string; label: string; icon: React.ReactNode; pressed?: boolean; sep?: boolean }[] = [
    { key: "bold", label: "Bold", icon: <BoldIcon />, pressed: active.bold },
    { key: "italic", label: "Italic", icon: <ItalicIcon />, pressed: active.italic },
    { key: "strike", label: "Strikethrough", icon: <StrikethroughIcon />, pressed: active.strikeThrough, sep: true },
    { key: "h2", label: "Heading", icon: <Heading2Icon />, pressed: active.h2 },
    { key: "ul", label: "Bullet list", icon: <ListIcon />, pressed: active.insertUnorderedList },
    { key: "ol", label: "Numbered list", icon: <ListOrderedIcon />, pressed: active.insertOrderedList },
    { key: "quote", label: "Quote", icon: <QuoteIcon />, pressed: active.blockquote },
    { key: "code", label: "Code block", icon: <CodeIcon />, pressed: active.pre, sep: true },
    { key: "link", label: "Link", icon: <Link2Icon />, pressed: active.link || !!link, sep: true },
    { key: "undo", label: "Undo", icon: <Undo2Icon /> },
    { key: "redo", label: "Redo", icon: <Redo2Icon /> },
  ]

  const over = maxLength != null && count > maxLength
  const empty = count === 0 && !blocks

  return (
    <div
      data-slot="rich-text-editor"
      data-disabled={disabled || undefined}
      data-invalid={over || undefined}
      className={cn(
        "grid w-full min-w-0 overflow-hidden rounded-(--tl-r-card) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card text-(length:--tl-text-body) leading-(--tl-leading) transition-[border-color] duration-(--tl-quick) ease-(--tl-ease) has-[[contenteditable]:focus-visible]:border-(--tl-hair-strong) has-[[contenteditable]:focus-visible]:outline-2 has-[[contenteditable]:focus-visible]:outline-offset-2 has-[[contenteditable]:focus-visible]:outline-(--tl-focus) data-disabled:opacity-45 data-invalid:border-(--tl-danger-border)",
        className
      )}
    >
      <ToolbarPrimitive.Root
        aria-label="Formatting"
        data-slot="rich-text-editor-toolbar"
        className="flex min-h-[44px] flex-wrap items-center gap-[4px] border-b-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) px-(--tl-pad-ctrl) py-(--tl-py-sm)"
      >
        {tools.map((tool) => (
          <React.Fragment key={tool.key}>
            <ToolbarPrimitive.Button
              aria-label={tool.label}
              title={tool.label}
              aria-pressed={tool.pressed === undefined ? undefined : !!tool.pressed}
              disabled={disabled}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => runTool(tool.key)}
              className="tl-focus grid size-[28px] cursor-pointer place-items-center rounded-(--tl-r-tag) text-(--tl-ink-2) transition-colors outline-none hover:bg-(--tl-stone) hover:text-foreground disabled:cursor-not-allowed disabled:opacity-45 aria-pressed:bg-(--tl-wash) aria-pressed:text-(--tl-wash-ink) [&_svg]:size-[16px] [&_svg]:stroke-[1.5]"
            >
              {tool.icon}
            </ToolbarPrimitive.Button>
            {tool.sep ? <ToolbarPrimitive.Separator className="mx-[4px] h-[16px] w-[0.5px] bg-(--tl-hair-mid)" /> : null}
          </React.Fragment>
        ))}
      </ToolbarPrimitive.Root>

      {link ? (
        <form
          data-slot="rich-text-editor-link"
          className="flex items-center gap-(--tl-gap-sm) border-b-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen)/60 px-(--tl-px-md) py-(--tl-py-sm)"
          onSubmit={(event) => {
            event.preventDefault()
            applyLink()
          }}
        >
          <Link2Icon aria-hidden="true" strokeWidth={1.5} className="size-[14px] shrink-0 text-(--tl-ink-3)" />
          <input
            ref={linkInput}
            aria-label="Link URL"
            aria-invalid={link.error || undefined}
            placeholder="Paste a link, empty to remove"
            value={link.url}
            onChange={(event) => setLink({ url: event.target.value, error: false })}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault()
                setLink(null)
                restore()
              }
            }}
            className="h-(--tl-h-sm) min-w-0 flex-1 bg-transparent text-(length:--tl-text-sm) leading-(--tl-leading) text-foreground outline-none placeholder:text-(--tl-ink-3) aria-invalid:text-(--tl-danger-ink)"
          />
          {link.error ? <span className="text-(length:--tl-text-xs) text-(--tl-danger-ink)">Not allowed</span> : null}
          <button
            type="submit"
            className="tl-hair-btn tl-focus h-[26px] cursor-pointer rounded-(--tl-r-tag) px-(--tl-pad-ctrl) text-(length:--tl-text-xs) font-medium"
          >
            Apply
          </button>
        </form>
      ) : null}

      <div className="relative">
        {placeholder && empty ? (
          <span aria-hidden="true" className="pointer-events-none absolute top-(--tl-pad-card) left-[16px] text-(--tl-ink-3)">
            {placeholder}
          </span>
        ) : null}
        <div
          ref={ref}
          role="textbox"
          aria-multiline="true"
          aria-label={ariaLabelledby ? undefined : ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-placeholder={placeholder}
          aria-invalid={over || undefined}
          aria-disabled={disabled || undefined}
          data-slot="rich-text-editor-content"
          contentEditable={!disabled}
          suppressContentEditableWarning
          spellCheck
          style={{ minHeight }}
          onInput={emit}
          onBlur={() => {
            const sel = document.getSelection()
            if (sel && sel.rangeCount && inside(sel.anchorNode)) saved.current = sel.getRangeAt(0).cloneRange()
          }}
          onKeyDown={(event) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
              event.preventDefault()
              openLink()
            }
          }}
          onPaste={(event) => {
            event.preventDefault()
            exec("insertText", event.clipboardData.getData("text/plain"))
          }}
          className={cn(
            "max-h-[480px] overflow-y-auto p-(--tl-pad-card) text-(length:--tl-text-body) leading-(--tl-leading) text-foreground outline-none",
            "[&_p]:my-0 [&_p+p]:mt-[8px] [&_h2]:mt-[16px] [&_h2]:mb-[6px] [&_h2]:text-[16px] [&_h2]:leading-[1.25] [&_h2]:font-semibold [&_h2:first-child]:mt-0",
            "[&_ul]:my-[8px] [&_ul]:list-disc [&_ul]:pl-[20px] [&_ol]:my-[8px] [&_ol]:list-decimal [&_ol]:pl-[20px] [&_li]:my-[2px] [&_li]:marker:text-(--tl-ink-3)",
            "[&_blockquote]:my-[10px] [&_blockquote]:rounded-(--tl-r-ctrl) [&_blockquote]:border-(length:--tl-hair-w) [&_blockquote]:border-(--tl-wash-line) [&_blockquote]:bg-(--tl-linen) [&_blockquote]:px-[14px] [&_blockquote]:py-[10px] [&_blockquote]:text-(--tl-ink-2)",
            "[&_pre]:my-[10px] [&_pre]:overflow-x-auto [&_pre]:rounded-(--tl-r-ctrl) [&_pre]:border-(length:--tl-hair-w) [&_pre]:border-(--tl-hair) [&_pre]:bg-(--tl-code-bg) [&_pre]:px-(--tl-px-md) [&_pre]:py-[10px] [&_pre]:font-tl-mono [&_pre]:text-(length:--tl-text-xs) [&_pre]:whitespace-pre-wrap",
            "[&_a]:text-foreground [&_a]:underline [&_a]:decoration-(--tl-hair-strong) [&_a]:underline-offset-[3px] [&_b]:font-semibold [&_strong]:font-semibold"
          )}
        />
      </div>

      {maxLength != null ? (
        <div
          data-slot="rich-text-editor-count"
          className={cn(
            "flex justify-end border-t-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen)/60 px-(--tl-px-lg) py-(--tl-py-md) font-tl-mono text-(length:--tl-text-xs) leading-(--tl-leading) tabular-nums text-(--tl-ink-3)",
            over && "text-(--tl-danger-ink)"
          )}
        >
          {count.toLocaleString("en-US")} / {maxLength.toLocaleString("en-US")}
        </div>
      ) : null}
    </div>
  )
}

export { RichTextEditor }
