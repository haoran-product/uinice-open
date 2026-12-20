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
 * RichTextEditor · Cyanotype Plan
 * Blueprint specification editor (.hb-board + .hb-field focus lock) with a 24px .hb-chrome top bar,
 * recessed formatting toolbar (30px drafting tools, full-perimeter .hb-selected active states, 0.5px dividers),
 * and an IBM Plex Mono character counter. Blockquotes render as full-perimeter dashed .hb-zone callouts
 * (never a left vertical accent bar).
 *   <RichTextEditor aria-label="Product description" defaultValue="<p>Hello</p>" onChange={setHtml} placeholder="Write…" maxLength={500} />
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
  minHeight = 148,
  "aria-label": ariaLabel = "Text editor",
  "aria-labelledby": ariaLabelledby,
}: {
  className?: string
  /** Controlled HTML. */
  value?: string
  defaultValue?: string
  onChange?: (html: string) => void
  placeholder?: string
  /** Shows "count / max" and turns destructive past it (typing is not blocked). */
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
        "hb-board hb-field grid w-full min-w-0 overflow-hidden rounded-(--hb-r-board) font-hb-sans text-[14px] data-disabled:opacity-45 data-invalid:border-destructive",
        className
      )}
    >
      <ToolbarPrimitive.Root
        aria-label="Formatting"
        data-slot="rich-text-editor-toolbar"
        className="flex flex-wrap items-center gap-[4px] border-b-[0.5px] border-(--hb-hair) bg-(--hb-well)/75 px-[10px] py-[6px]"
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
              className="hb-press grid size-(--hb-h-sm) cursor-pointer place-items-center rounded-(--hb-r-ctl) border border-transparent text-muted-foreground outline-none hover:border-(--hb-hair) hover:bg-card hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-45 aria-pressed:border-primary aria-pressed:bg-(--hb-select) aria-pressed:text-(--hb-select-ink) [&_svg]:size-[15px] [&_svg]:stroke-[1.5]"
            >
              {tool.icon}
            </ToolbarPrimitive.Button>
            {tool.sep ? <ToolbarPrimitive.Separator className="mx-[4px] h-[16px] w-[0.5px] bg-(--hb-hair)" /> : null}
          </React.Fragment>
        ))}
      </ToolbarPrimitive.Root>

      {link ? (
        <form
          data-slot="rich-text-editor-link"
          className="flex items-center gap-(--hb-gap-tight) border-b-[0.5px] border-(--hb-hair) bg-(--hb-well)/40 px-[12px] py-[6px]"
          onSubmit={(event) => {
            event.preventDefault()
            applyLink()
          }}
        >
          <Link2Icon aria-hidden="true" strokeWidth={1.5} className="size-[14px] shrink-0 text-(--hb-ink-dim)" />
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
            className="h-[28px] min-w-0 flex-1 bg-transparent font-hb-mono text-[12px] text-foreground outline-none placeholder:text-(--hb-ink-dim) aria-invalid:text-destructive"
          />
          {link.error ? <span className="hb-coord text-destructive">INVALID URL</span> : null}
          <button
            type="submit"
            className="hb-tool h-(--hb-h-pill) cursor-pointer px-[12px] font-hb-mono text-[11px] font-semibold focus-visible:outline-[1.5px] focus-visible:outline-primary"
          >
            Apply
          </button>
        </form>
      ) : null}

      <div className="relative">
        {placeholder && empty ? (
          <span aria-hidden="true" className="pointer-events-none absolute top-[14px] start-[16px] text-(--hb-ink-dim)">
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
            "max-h-[480px] overflow-y-auto px-[16px] py-[14px] leading-[22px] text-foreground outline-none",
            "[&_p]:my-0 [&_p+p]:mt-[8px] [&_h2]:font-hb-display [&_h2]:mt-[14px] [&_h2]:mb-[4px] [&_h2]:text-[16px] [&_h2]:leading-[22px] [&_h2]:font-bold [&_h2:first-child]:mt-0",
            "[&_ul]:my-[8px] [&_ul]:list-disc [&_ul]:ps-[20px] [&_ol]:my-[8px] [&_ol]:list-decimal [&_ol]:ps-[20px] [&_li]:my-[2px] [&_li]:marker:text-(--hb-dash)",
            "[&_blockquote]:my-[10px] [&_blockquote]:rounded-(--hb-r-zone) [&_blockquote]:border [&_blockquote]:border-dashed [&_blockquote]:border-(--hb-dash) [&_blockquote]:bg-(--hb-well)/35 [&_blockquote]:px-[14px] [&_blockquote]:py-[10px] [&_blockquote]:text-muted-foreground",
            "[&_pre]:my-[10px] [&_pre]:overflow-x-auto [&_pre]:rounded-(--hb-r-ctl) [&_pre]:border [&_pre]:border-(--hb-hair) [&_pre]:bg-(--hb-well) [&_pre]:px-[12px] [&_pre]:py-[10px] [&_pre]:font-hb-mono [&_pre]:text-[12px] [&_pre]:whitespace-pre-wrap",
            "[&_a]:text-primary [&_a]:underline [&_a]:decoration-(--hb-dash) [&_a]:decoration-dashed [&_a]:underline-offset-2 [&_b]:font-semibold [&_strong]:font-semibold"
          )}
        />
      </div>

      {maxLength != null ? (
        <div
          data-slot="rich-text-editor-count"
          className={cn("hb-coord flex justify-end border-t-[0.5px] border-(--hb-hair) bg-(--hb-well)/45 px-[16px] py-[6px] text-(--hb-ink-dim)", over && "text-destructive")}
        >
          {count.toLocaleString("en-US")} / {maxLength.toLocaleString("en-US")}
        </div>
      ) : null}
    </div>
  )
}

export { RichTextEditor }
