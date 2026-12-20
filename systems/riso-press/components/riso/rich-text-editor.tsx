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
 * RichTextEditor · Riso Press
 * Galley copy editor: square-cut 2px ink frame focusing to drum-1 border + 2px blue plate,
 * 30px square toolbar slugs (solid ink when active), .dr-line-field link bar, 14px Work Sans body, and a .dr-folio character counter.
 * <RichTextEditor aria-label="Edition notes" defaultValue="<p>Printed on 170gsm cotton.</p>" maxLength={500} />
 */
type FormatMark = "bold" | "italic" | "strikeThrough" | "insertUnorderedList" | "insertOrderedList"
type FormatBlock = "h2" | "blockquote" | "pre"

const MARK_LIST: FormatMark[] = ["bold", "italic", "strikeThrough", "insertUnorderedList", "insertOrderedList"]

function cleanLink(raw: string) {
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
  /** Controlled HTML value. */
  value?: string
  defaultValue?: string
  onChange?: (html: string) => void
  placeholder?: string
  /** Prints "count / max" in the colophon bar and turns destructive past limit. */
  maxLength?: number
  disabled?: boolean
  /** Editable area min-height in px. */
  minHeight?: number
  "aria-label"?: string
  "aria-labelledby"?: string
}) {
  const editorRef = React.useRef<HTMLDivElement>(null)
  const rangeRef = React.useRef<Range | null>(null)
  const snapshotRef = React.useRef<string | null>(null)
  const urlInputRef = React.useRef<HTMLInputElement>(null)
  const [marks, setMarks] = React.useState<Record<string, boolean>>({})
  const [chars, setChars] = React.useState(0)
  const [hasBlocks, setHasBlocks] = React.useState(false)
  const [linkDraft, setLinkDraft] = React.useState<{ url: string; error: boolean } | null>(null)

  const within = (node: Node | null) => !!node && !!editorRef.current?.contains(node)

  const countText = React.useCallback(() => {
    const el = editorRef.current
    if (!el) return
    setChars((el.textContent ?? "").length)
    setHasBlocks(!!el.querySelector("li,pre,blockquote,h2"))
  }, [])

  React.useEffect(() => {
    const el = editorRef.current
    if (!el) return
    const incoming = value ?? (snapshotRef.current === null ? (defaultValue ?? "") : null)
    if (incoming !== null && incoming !== el.innerHTML) el.innerHTML = incoming
    snapshotRef.current = el.innerHTML
    countText()
  }, [value, defaultValue, countText])

  const syncSelection = React.useCallback(() => {
    const sel = document.getSelection()
    if (!sel || !within(sel.anchorNode)) return
    const next: Record<string, boolean> = {}
    for (const m of MARK_LIST) next[m] = document.queryCommandState(m)
    const block = document.queryCommandValue("formatBlock").toLowerCase()
    for (const b of ["h2", "blockquote", "pre"]) next[b] = block === b
    const anchor = sel.anchorNode instanceof Element ? sel.anchorNode : sel.anchorNode?.parentElement
    next.link = !!anchor?.closest("a") && within(anchor?.closest("a") ?? null)
    setMarks(next)
  }, [])

  React.useEffect(() => {
    document.addEventListener("selectionchange", syncSelection)
    return () => document.removeEventListener("selectionchange", syncSelection)
  }, [syncSelection])

  const pushChange = () => {
    const el = editorRef.current
    if (!el) return
    if (!(el.textContent ?? "").trim() && !el.querySelector("img,li,pre,blockquote,h2")) el.innerHTML = ""
    const html = el.innerHTML
    countText()
    if (html === snapshotRef.current) return
    snapshotRef.current = html
    onChange?.(html)
  }

  const focusEditor = () => {
    const el = editorRef.current
    if (!el) return
    const outside = document.activeElement !== el
    el.focus()
    const sel = document.getSelection()
    if (sel && rangeRef.current && (outside || !within(sel.anchorNode))) {
      sel.removeAllRanges()
      sel.addRange(rangeRef.current)
    }
  }

  const runCmd = (cmd: string, arg?: string) => {
    if (disabled) return
    focusEditor()
    document.execCommand("defaultParagraphSeparator", false, "p")
    document.execCommand(cmd, false, arg)
    pushChange()
    syncSelection()
  }

  const setBlock = (block: FormatBlock) => runCmd("formatBlock", marks[block] ? "<p>" : `<${block}>`)

  const promptLink = () => {
    if (disabled) return
    const sel = document.getSelection()
    if (sel && sel.rangeCount && within(sel.anchorNode)) rangeRef.current = sel.getRangeAt(0).cloneRange()
    const anchor = sel?.anchorNode instanceof Element ? sel.anchorNode : sel?.anchorNode?.parentElement
    const a = anchor?.closest("a")
    setLinkDraft({ url: a && within(a) ? (a.getAttribute("href") ?? "") : "", error: false })
    requestAnimationFrame(() => urlInputRef.current?.focus())
  }

  const commitLink = () => {
    if (!linkDraft) return
    const url = cleanLink(linkDraft.url)
    if (url === null) return setLinkDraft({ ...linkDraft, error: true })
    setLinkDraft(null)
    focusEditor()
    const sel = document.getSelection()
    if (!url) return runCmd("unlink")
    if (sel && sel.isCollapsed) {
      const text = linkDraft.url.trim()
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
    runCmd("createLink", url)
    sel?.collapseToEnd()
  }

  const dispatchTool = (key: string) => {
    switch (key) {
      case "bold":
      case "italic":
      case "undo":
      case "redo":
        return runCmd(key)
      case "strike":
        return runCmd("strikeThrough")
      case "h2":
        return setBlock("h2")
      case "ul":
        return runCmd("insertUnorderedList")
      case "ol":
        return runCmd("insertOrderedList")
      case "quote":
        return setBlock("blockquote")
      case "code":
        return setBlock("pre")
      case "link":
        return promptLink()
    }
  }

  const toolbarItems: { key: string; label: string; icon: React.ReactNode; pressed?: boolean; sep?: boolean }[] = [
    { key: "bold", label: "Bold", icon: <BoldIcon />, pressed: marks.bold },
    { key: "italic", label: "Italic", icon: <ItalicIcon />, pressed: marks.italic },
    { key: "strike", label: "Strikethrough", icon: <StrikethroughIcon />, pressed: marks.strikeThrough, sep: true },
    { key: "h2", label: "Heading", icon: <Heading2Icon />, pressed: marks.h2 },
    { key: "ul", label: "Bullet list", icon: <ListIcon />, pressed: marks.insertUnorderedList },
    { key: "ol", label: "Numbered list", icon: <ListOrderedIcon />, pressed: marks.insertOrderedList },
    { key: "quote", label: "Quote", icon: <QuoteIcon />, pressed: marks.blockquote },
    { key: "code", label: "Code block", icon: <CodeIcon />, pressed: marks.pre, sep: true },
    { key: "link", label: "Link", icon: <Link2Icon />, pressed: marks.link || !!linkDraft, sep: true },
    { key: "undo", label: "Undo", icon: <Undo2Icon /> },
    { key: "redo", label: "Redo", icon: <Redo2Icon /> },
  ]

  const overLimit = maxLength != null && chars > maxLength
  const isBlank = chars === 0 && !hasBlocks

  return (
    <div
      data-slot="rich-text-editor"
      data-disabled={disabled || undefined}
      data-invalid={overLimit || undefined}
      className={cn(
        "grid w-full min-w-0 overflow-hidden rounded-none border-2 border-(--dr-rule) bg-card text-[14px] transition-[border-color,box-shadow] duration-(--dr-quick) ease-dr has-[[contenteditable]:focus-visible]:border-primary has-[[contenteditable]:focus-visible]:shadow-[2px_2px_0_0_var(--dr-ink-blue)] data-disabled:opacity-45 data-invalid:border-destructive",
        className
      )}
    >
      <ToolbarPrimitive.Root
        aria-label="Formatting"
        data-slot="rich-text-editor-toolbar"
        className="flex flex-wrap items-center gap-[4px] border-b-2 border-(--dr-rule) bg-surface-2 px-[8px] py-[6px]"
      >
        {toolbarItems.map((tool) => (
          <React.Fragment key={tool.key}>
            <ToolbarPrimitive.Button
              aria-label={tool.label}
              title={tool.label}
              aria-pressed={tool.pressed === undefined ? undefined : !!tool.pressed}
              disabled={disabled}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => dispatchTool(tool.key)}
              className="grid size-(--dr-ctl-h-sm) cursor-pointer place-items-center rounded-none text-muted-foreground transition-colors outline-none hover:bg-card hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:bg-foreground aria-pressed:text-background [&_svg]:size-[14px]"
            >
              {tool.icon}
            </ToolbarPrimitive.Button>
            {tool.sep ? <ToolbarPrimitive.Separator className="mx-[4px] h-[18px] w-px bg-foreground/40" /> : null}
          </React.Fragment>
        ))}
      </ToolbarPrimitive.Root>

      {linkDraft ? (
        <form
          data-slot="rich-text-editor-link"
          className="flex items-center gap-[10px] border-b border-foreground/40 bg-background px-[12px] py-[8px]"
          onSubmit={(event) => {
            event.preventDefault()
            commitLink()
          }}
        >
          <Link2Icon aria-hidden="true" className="size-[14px] shrink-0 text-primary" />
          <input
            ref={urlInputRef}
            aria-label="Link URL"
            aria-invalid={linkDraft.error || undefined}
            placeholder="Paste a link, empty to remove"
            value={linkDraft.url}
            onChange={(event) => setLinkDraft({ url: event.target.value, error: false })}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault()
                setLinkDraft(null)
                focusEditor()
              }
            }}
            className="dr-line-field h-(--dr-ctl-h-sm) min-w-0 flex-1 text-[14px] text-foreground placeholder:font-dr-mono placeholder:text-[11px] placeholder:text-faint aria-invalid:text-destructive"
          />
          {linkDraft.error ? <span className="dr-label text-destructive">Invalid URL</span> : null}
          <button
            type="submit"
            className="dr-plate h-(--dr-ctl-h-xs) cursor-pointer rounded-none px-[10px] font-dr-mono text-[9px] font-bold tracking-[0.14em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)"
          >
            Apply
          </button>
        </form>
      ) : null}

      <div className="relative">
        {placeholder && isBlank ? (
          <span aria-hidden="true" className="pointer-events-none absolute top-[12px] left-[14px] font-dr-mono text-[11px] tracking-[0.06em] text-faint">
            {placeholder}
          </span>
        ) : null}
        <div
          ref={editorRef}
          role="textbox"
          aria-multiline="true"
          aria-label={ariaLabelledby ? undefined : ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-placeholder={placeholder}
          aria-invalid={overLimit || undefined}
          aria-disabled={disabled || undefined}
          data-slot="rich-text-editor-content"
          contentEditable={!disabled}
          suppressContentEditableWarning
          spellCheck
          style={{ minHeight }}
          onInput={pushChange}
          onBlur={() => {
            const sel = document.getSelection()
            if (sel && sel.rangeCount && within(sel.anchorNode)) rangeRef.current = sel.getRangeAt(0).cloneRange()
          }}
          onKeyDown={(event) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
              event.preventDefault()
              promptLink()
            }
          }}
          onPaste={(event) => {
            event.preventDefault()
            runCmd("insertText", event.clipboardData.getData("text/plain"))
          }}
          className={cn(
            "max-h-[480px] overflow-y-auto px-[14px] py-[12px] leading-[1.5] text-foreground outline-none",
            "[&_p]:my-0 [&_p+p]:mt-[10px] [&_h2]:mt-[14px] [&_h2]:mb-[4px] [&_h2]:font-dr-display [&_h2]:text-[22px] [&_h2]:leading-[0.95] [&_h2]:font-bold [&_h2]:uppercase [&_h2:first-child]:mt-0",
            "[&_ul]:my-[8px] [&_ul]:list-square [&_ul]:pl-[20px] [&_ol]:my-[8px] [&_ol]:list-decimal [&_ol]:pl-[20px] [&_li]:my-[2px] [&_li]:marker:text-primary",
            "[&_blockquote]:my-[10px] [&_blockquote]:border-2 [&_blockquote]:border-(--dr-rule) [&_blockquote]:border-t-[3px] [&_blockquote]:border-t-primary [&_blockquote]:bg-surface-2/60 [&_blockquote]:px-[14px] [&_blockquote]:py-[10px] [&_blockquote]:text-foreground",
            "[&_pre]:my-[10px] [&_pre]:overflow-x-auto [&_pre]:rounded-none [&_pre]:border [&_pre]:border-foreground/30 [&_pre]:bg-(--dr-code-bg) [&_pre]:px-[12px] [&_pre]:py-[8px] [&_pre]:font-dr-mono [&_pre]:text-[12px] [&_pre]:whitespace-pre-wrap",
            "[&_a]:text-(--dr-brand-text) [&_a]:underline [&_a]:decoration-current [&_a]:decoration-2 [&_a]:underline-offset-[3px] [&_b]:font-bold [&_strong]:font-bold"
          )}
        />
      </div>

      {maxLength != null ? (
        <div
          data-slot="rich-text-editor-count"
          className={cn("dr-folio flex justify-end border-t border-foreground/40 px-[14px] py-[6px] tabular-nums text-muted-foreground", overLimit && "text-destructive")}
        >
          {chars.toLocaleString("en-US")} / {maxLength.toLocaleString("en-US")}
        </div>
      ) : null}
    </div>
  )
}

export { RichTextEditor }
