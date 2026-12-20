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
 * RichTextEditor · Helios HUD
 * Tactical document console inside a 1.5px bracketed .hh-field frame (.hh-brackets) with full-perimeter gold focus lock,
 * surface-2 toolbar strip of 26px (--hh-ctl-sm) square actuator keys (active fills solid gold), Archivo 13px canvas
 * with 20px Relic tile padding, and an Azeret Mono status counter bar.
 * Usage: <RichTextEditor aria-label="Incident brief" defaultValue="<p>Status nominal</p>" maxLength={500} />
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
  value?: string
  defaultValue?: string
  onChange?: (html: string) => void
  placeholder?: string
  maxLength?: number
  disabled?: boolean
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
        "hh-brackets hh-field grid w-full min-w-0 overflow-hidden rounded-none border-(length:--hh-frame) border-input bg-card font-hh-sans text-hh-body transition-[border-color,box-shadow] duration-(--hh-hover) ease-hh has-[[contenteditable]:focus-visible]:border-primary has-[[contenteditable]:focus-visible]:shadow-[inset_0_0_0_1px_var(--primary)] data-disabled:opacity-40 data-invalid:border-destructive data-invalid:shadow-[inset_0_0_0_1px_var(--destructive)]",
        className
      )}
    >
      <ToolbarPrimitive.Root
        aria-label="Formatting"
        data-slot="rich-text-editor-toolbar"
        className="flex min-h-(--hh-ctl) flex-wrap items-center gap-[3px] border-b-(length:--hh-hair) border-border bg-surface-2 px-(--hh-gap-led) py-(--hh-gap-led)"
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
              className="hh-press grid size-(--hh-ctl-sm) cursor-pointer place-items-center rounded-none border-(length:--hh-hair) border-transparent text-muted-foreground outline-none hover:border-border hover:bg-card hover:text-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:border-(--hh-em-border) aria-pressed:bg-primary aria-pressed:text-primary-foreground [&_svg]:size-3.5"
            >
              {tool.icon}
            </ToolbarPrimitive.Button>
            {tool.sep ? <ToolbarPrimitive.Separator className="mx-1 h-4 w-(--hh-hair) bg-border" /> : null}
          </React.Fragment>
        ))}
      </ToolbarPrimitive.Root>

      {link ? (
        <form
          data-slot="rich-text-editor-link"
          className="flex h-(--hh-ctl) items-center gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border bg-surface-2/60 px-(--hh-pad-chip)"
          onSubmit={(event) => {
            event.preventDefault()
            applyLink()
          }}
        >
          <Link2Icon aria-hidden="true" className="size-3.5 shrink-0 text-(--hh-brand-text)" />
          <input
            ref={linkInput}
            aria-label="Link URL"
            aria-invalid={link.error || undefined}
            placeholder="PASTE URL // EMPTY TO UNLINK"
            value={link.url}
            onChange={(event) => setLink({ url: event.target.value, error: false })}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault()
                setLink(null)
                restore()
              }
            }}
            className="h-full min-w-0 flex-1 bg-transparent font-hh-mono text-hh-ctl text-foreground outline-none placeholder:font-hh-mono placeholder:text-hh-label placeholder:tracking-[0.06em] placeholder:uppercase placeholder:text-faint aria-invalid:text-destructive"
          />
          {link.error ? <span className="font-hh-mono text-hh-micro uppercase text-destructive">BLOCKED</span> : null}
          <button
            type="submit"
            className="hh-press h-(--hh-ctl-xs) cursor-pointer rounded-none border-(length:--hh-hair) border-primary bg-soft px-(--hh-gap-led) font-hh-mono text-hh-micro font-bold tracking-[0.06em] uppercase text-(--hh-brand-text) outline-none hover:bg-primary hover:text-primary-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary"
          >
            APPLY
          </button>
        </form>
      ) : null}

      <div className="relative">
        {placeholder && empty ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-(--hh-pad-tile) left-(--hh-pad-tile) font-hh-mono text-hh-label tracking-[0.06em] uppercase text-faint"
          >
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
            "max-h-[480px] overflow-y-auto p-(--hh-pad-tile) font-hh-sans text-hh-body text-foreground outline-none",
            "[&_p]:my-0 [&_p+p]:mt-2 [&_h2]:mt-3 [&_h2]:mb-1 [&_h2]:font-hh-display [&_h2]:text-hh-read [&_h2]:font-bold [&_h2]:uppercase [&_h2:first-child]:mt-0",
            "[&_ul]:my-1.5 [&_ul]:list-square [&_ul]:pl-5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-0.5 [&_li]:marker:text-primary",
            "[&_blockquote]:my-2 [&_blockquote]:border-(length:--hh-hair) [&_blockquote]:border-border [&_blockquote]:bg-surface-2/70 [&_blockquote]:px-(--hh-pad-chip) [&_blockquote]:py-1 [&_blockquote]:text-muted-foreground",
            "[&_pre]:my-2 [&_pre]:overflow-x-auto [&_pre]:rounded-none [&_pre]:border-(length:--hh-hair) [&_pre]:border-border [&_pre]:bg-(--hh-code-bg) [&_pre]:px-(--hh-pad-chip) [&_pre]:py-(--hh-gap-led) [&_pre]:font-hh-mono [&_pre]:text-hh-label [&_pre]:whitespace-pre-wrap [&_pre]:text-(--hh-code-fg)",
            "[&_a]:font-hh-mono [&_a]:text-(--hh-brand-text) [&_a]:underline [&_a]:decoration-(--hh-brand) [&_a]:underline-offset-3 [&_b]:font-semibold [&_strong]:font-semibold"
          )}
        />
      </div>

      {maxLength != null ? (
        <div
          data-slot="rich-text-editor-count"
          className={cn(
            "flex items-center justify-between border-t-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-micro tracking-[0.06em] uppercase text-faint tabular-nums",
            over && "text-destructive"
          )}
        >
          <span>// BUFFER LENGTH</span>
          <span>
            {count.toLocaleString("en-US")} / {maxLength.toLocaleString("en-US")}
          </span>
        </div>
      ) : null}
    </div>
  )
}

export { RichTextEditor }
