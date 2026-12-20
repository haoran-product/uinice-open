"use client"

import * as React from "react"
import { ArrowUpIcon, SquareIcon } from "lucide-react"

import { Button } from "@/components/carbon/button"
import { cn } from "@/lib/utils"

/**
 * PromptInput · Carbon Edge
 * IBM Carbon bottom-bordered `.ce-field` chat composer (`p-4`, `border-b border-(--ce-field-line)`, crisp 2px inset `--ce-focus` outline)
 * with an auto-growing 14px/20px textarea and footer toolbar: sharp 0px Carbon Gray 80 (`variant="secondary"`) tool buttons left,
 * and a 32px square 0px IBM Blue (`.ce-primary`) send/stop button right. Enter sends, Shift+Enter adds a newline, IME composition is respected.
 *   <PromptInput onSubmit={(text) => send(text)} loading={busy}>
 *     <PromptInputTextarea placeholder="Ask anything about your orders…" />
 *     <PromptInputToolbar>
 *       <PromptInputTool><PaperclipIcon />Attach</PromptInputTool>
 *       <PromptInputSubmit />
 *     </PromptInputToolbar>
 *   </PromptInput>
 */
type PromptInputContextValue = {
  value: string
  setValue: (v: string) => void
  submit: () => void
  loading: boolean
  disabled: boolean
  onStop?: () => void
}

const PromptInputContext = React.createContext<PromptInputContextValue | null>(null)

function usePromptInput() {
  const ctx = React.useContext(PromptInputContext)
  if (!ctx) throw new Error("PromptInput parts must be used inside <PromptInput>.")
  return ctx
}

function PromptInput({
  className,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  onStop,
  loading = false,
  disabled = false,
  clearOnSubmit = true,
  children,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit" | "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called with the trimmed text. Not called while loading / disabled or when the text is empty. */
  onSubmit?: (value: string) => void
  /** Shown as a Stop button while loading. */
  onStop?: () => void
  loading?: boolean
  disabled?: boolean
  /** Clear the field after submit (uncontrolled mode only). Default true. */
  clearOnSubmit?: boolean
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp ?? inner

  const setValue = React.useCallback(
    (v: string) => {
      if (valueProp === undefined) setInner(v)
      onValueChange?.(v)
    },
    [valueProp, onValueChange]
  )

  const submit = React.useCallback(() => {
    const text = value.trim()
    if (!text || loading || disabled) return
    onSubmit?.(text)
    if (clearOnSubmit && valueProp === undefined) setInner("")
  }, [value, loading, disabled, onSubmit, clearOnSubmit, valueProp])

  const ctx = React.useMemo(
    () => ({ value, setValue, submit, loading, disabled, onStop }),
    [value, setValue, submit, loading, disabled, onStop]
  )

  return (
    <PromptInputContext.Provider value={ctx}>
      <form
        data-slot="prompt-input"
        data-loading={loading || undefined}
        data-disabled={disabled || undefined}
        aria-busy={loading || undefined}
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className={cn(
          "ce-field grid w-full gap-3 rounded-none border border-(--ce-rule) border-b-(--ce-field-line) bg-(--ce-field) p-4 font-ce-sans text-[14px] leading-[20px] tracking-[0.16px] transition-colors duration-(--ce-quick) ease-ce has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:-outline-offset-2 has-[textarea:focus-visible]:outline-(--ce-focus) data-disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
      </form>
    </PromptInputContext.Provider>
  )
}

function PromptInputTextarea({
  className,
  onKeyDown,
  onChange,
  maxHeight = 192,
  ...props
}: Omit<React.ComponentProps<"textarea">, "value" | "defaultValue"> & {
  /** Grows with the text up to this many px, then scrolls. */
  maxHeight?: number
}) {
  const { value, setValue, submit, disabled } = usePromptInput()
  const ref = React.useRef<HTMLTextAreaElement>(null)

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`
    el.style.overflowY = el.scrollHeight > maxHeight ? "auto" : "hidden"
  }, [value, maxHeight])

  return (
    <textarea
      ref={ref}
      data-slot="prompt-input-textarea"
      rows={1}
      aria-label={props["aria-label"] ?? "Message"}
      disabled={disabled}
      value={value}
      onChange={(e) => {
        setValue(e.target.value)
        onChange?.(e)
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.defaultPrevented) return
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
          e.preventDefault()
          submit()
        }
      }}
      className={cn(
        "block min-h-6 w-full resize-none bg-transparent text-[14px] leading-[20px] tracking-[0.16px] text-foreground outline-none placeholder:text-(--ce-ink-placeholder) disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

function PromptInputToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="prompt-input-toolbar" className={cn("flex items-center gap-2 border-t border-(--ce-rule) pt-3", className)} {...props} />
}

/** Sharp 0px Carbon secondary xs button for the toolbar (Attach, model picker…). */
function PromptInputTool({ className, type = "button", ...props }: React.ComponentProps<typeof Button>) {
  return <Button data-slot="prompt-input-tool" type={type} variant="secondary" size="xs" className={className} {...props} />
}

/** Sharp 32px square IBM Blue send button (zero pill rounding). Becomes Stop while loading when PromptInput has `onStop`. */
function PromptInputSubmit({ className, children, disabled: disabledProp, ...props }: React.ComponentProps<"button">) {
  const { value, loading, disabled, onStop } = usePromptInput()
  const stop = loading && !!onStop
  const blocked = disabledProp || disabled || (!stop && (loading || !value.trim()))

  return (
    <button
      data-slot="prompt-input-submit"
      type={stop ? "button" : "submit"}
      aria-label={stop ? "Stop" : "Send"}
      disabled={blocked}
      onClick={stop ? onStop : undefined}
      className={cn(
        "ce-primary ce-focus ml-auto grid size-(--ce-ctl-sm) shrink-0 cursor-pointer place-items-center rounded-none transition-colors duration-100 ease-ce disabled:cursor-not-allowed disabled:bg-(--ce-layer-02) disabled:text-(--ce-ink-placeholder) [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children ?? (stop ? <SquareIcon aria-hidden className="size-3! fill-current" /> : <ArrowUpIcon aria-hidden />)}
    </button>
  )
}

export { PromptInput, PromptInputTextarea, PromptInputToolbar, PromptInputTool, PromptInputSubmit, usePromptInput }
