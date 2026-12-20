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
 * RichTextEditor · Carbon Edge
 * Sharp 0px IBM Carbon bottom-bordered `.ce-field` rich-text surface (`border border-(--ce-rule) border-b-(--ce-field-line)`)
 * with a 40px `--ce-layer-02` formatting toolbar (`32px` 0px square buttons whose active `aria-pressed` state adds a 2px IBM Blue bottom bar
 * and `--ce-layer-selected` fill). Focus draws a 2px solid `--ce-focus` inset outline; over `maxLength` turns the frame and `.ce-meta` counter Carbon Red.
 * Built on contentEditable + execCommand with plain-text paste and inline `.ce-field` link bar (`⌘K`).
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
  minHeight = 140,
  "aria-label": ariaLabel = "Text editor",
  "aria-labelledby": ariaLabelledby,
}: {
  className?: string
  /** Controlled HTML. */
  value?: string
  defaultValue?: string
  onChange?: (html: string) => void
  placeholder?: string
  /** Shows "count / max" and turns Carbon Red past it (typing is not blocked). */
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
        "ce-field grid w-full min-w-0 overflow-hidden rounded-none border border-(--ce-rule) border-b-(--ce-field-line) bg-(--ce-field) font-ce-sans text-[14px] leading-[20px] tracking-[0.16px] has-[[contenteditable]:focus-visible]:outline-2 has-[[contenteditable]:focus-visible]:-outline-offset-2 has-[[contenteditable]:focus-visible]:outline-(--ce-focus) data-disabled:opacity-50 data-invalid:outline-2 data-invalid:-outline-offset-2 data-invalid:outline-destructive",
        className
      )}
    >
      <ToolbarPrimitive.Root
        aria-label="Formatting"
        data-slot="rich-text-editor-toolbar"
        className="flex min-h-(--ce-ctl-md) flex-wrap items-center gap-0.5 border-b border-(--ce-rule) bg-(--ce-layer-02) px-2 py-1"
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
              className="ce-focus grid size-(--ce-ctl-sm) cursor-pointer place-items-center rounded-none text-muted-foreground transition-colors duration-100 ease-ce hover:bg-(--ce-layer-hover) hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-pressed:bg-(--ce-layer-selected) aria-pressed:text-(--ce-brand-text) [&_svg]:size-4"
            >
              {tool.icon}
            </ToolbarPrimitive.Button>
            {tool.sep ? <ToolbarPrimitive.Separator className="mx-1 h-4 w-px bg-(--ce-rule)" /> : null}
          </React.Fragment>
        ))}
      </ToolbarPrimitive.Root>

      {link ? (
        <form
          data-slot="rich-text-editor-link"
          className="flex h-(--ce-ctl-md) items-center gap-2 border-b border-(--ce-rule) bg-(--ce-layer-02) pr-1 pl-4"
          onSubmit={(event) => {
            event.preventDefault()
            applyLink()
          }}
        >
          <Link2Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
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
            className="h-full min-w-0 flex-1 bg-transparent text-[14px] leading-[18px] text-foreground outline-none placeholder:text-(--ce-ink-placeholder) aria-invalid:text-destructive"
          />
          {link.error ? <span className="ce-label font-semibold text-destructive">Not allowed</span> : null}
          <button
            type="submit"
            className="ce-primary ce-focus h-(--ce-ctl-sm) cursor-pointer rounded-none px-4 text-[12px] font-semibold tracking-[0.16px]"
          >
            Apply
          </button>
        </form>
      ) : null}

      <div className="relative">
        {placeholder && empty ? (
          <span aria-hidden="true" className="pointer-events-none absolute top-3 left-4 text-(--ce-ink-placeholder)">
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
            "max-h-[480px] overflow-y-auto px-4 py-3 text-[14px] leading-[20px] tracking-[0.16px] text-foreground outline-none",
            "[&_p]:my-0 [&_p+p]:mt-2 [&_h2]:mt-3 [&_h2]:mb-1 [&_h2]:text-[16px] [&_h2]:leading-[22px] [&_h2]:font-semibold [&_h2:first-child]:mt-0",
            "[&_ul]:my-1.5 [&_ul]:list-square [&_ul]:pl-5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-0.5 [&_li]:marker:text-(--ce-brand)",
            "[&_blockquote]:my-2 [&_blockquote]:border [&_blockquote]:border-(--ce-rule) [&_blockquote]:border-t-2 [&_blockquote]:border-t-(--ce-brand) [&_blockquote]:bg-(--ce-layer-02) [&_blockquote]:px-3.5 [&_blockquote]:py-2 [&_blockquote]:text-muted-foreground",
            "[&_pre]:my-2 [&_pre]:overflow-x-auto [&_pre]:rounded-none [&_pre]:border [&_pre]:border-(--ce-code-border) [&_pre]:bg-(--ce-code-bg) [&_pre]:px-3 [&_pre]:py-2.5 [&_pre]:font-ce-mono [&_pre]:text-[12px] [&_pre]:text-(--ce-code-fg) [&_pre]:whitespace-pre-wrap",
            "[&_a]:font-semibold [&_a]:text-(--ce-brand-text) [&_a]:underline [&_a]:decoration-(--ce-brand)/50 [&_a]:underline-offset-2 [&_b]:font-semibold [&_strong]:font-semibold"
          )}
        />
      </div>

      {maxLength != null ? (
        <div
          data-slot="rich-text-editor-count"
          className={cn("ce-meta flex justify-end border-t border-(--ce-rule) px-4 py-1.5 text-muted-foreground", over && "font-semibold text-destructive")}
        >
          {count.toLocaleString("en-US")} / {maxLength.toLocaleString("en-US")}
        </div>
      ) : null}
    </div>
  )
}

export { RichTextEditor }
