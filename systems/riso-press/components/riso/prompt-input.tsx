"use client"

import * as React from "react"
import { ArrowUpIcon, SquareIcon } from "lucide-react"

import { Button } from "@/components/riso/button"
import { cn } from "@/lib/utils"

/**
 * PromptInput · Riso Press
 * Tear-off pressroom reply slip: square-cut 2px ink frame on paper stock that shifts to drum-1 border + 2px blue plate on focus,
 * 14px Work Sans textarea, 1px hairline toolbar divider, and a 30px .dr-ink submit slug.
 * <PromptInput onSubmit={send}><PromptInputTextarea placeholder="Ask about ink trap…" /><PromptInputToolbar><PromptInputSubmit /></PromptInputToolbar></PromptInput>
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
  onSubmit?: (value: string) => void
  onStop?: () => void
  loading?: boolean
  disabled?: boolean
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
          "grid w-full gap-[12px] rounded-none border-2 border-(--dr-rule) bg-card p-[14px] text-[14px] transition-[border-color,box-shadow] duration-(--dr-quick) ease-dr has-[textarea:focus-visible]:border-primary has-[textarea:focus-visible]:shadow-[2px_2px_0_0_var(--dr-ink-blue)] data-disabled:opacity-45",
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
        "block min-h-[28px] w-full resize-none bg-transparent font-dr-sans text-[14px] leading-[1.5] text-foreground outline-none placeholder:font-dr-mono placeholder:text-[11px] placeholder:tracking-[0.06em] placeholder:text-faint disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

function PromptInputToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="prompt-input-toolbar"
      className={cn("flex flex-wrap items-center gap-[8px] border-t border-foreground/40 pt-[10px]", className)}
      {...props}
    />
  )
}

function PromptInputTool({ className, type = "button", ...props }: React.ComponentProps<typeof Button>) {
  return <Button data-slot="prompt-input-tool" type={type} variant="outline" size="xs" className={className} {...props} />
}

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
        "dr-ink ml-auto grid size-(--dr-ctl-h-sm) shrink-0 cursor-pointer place-items-center rounded-none outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    >
      {children ?? (stop ? <SquareIcon aria-hidden className="size-[11px]! fill-current" /> : <ArrowUpIcon aria-hidden />)}
    </button>
  )
}

export { PromptInput, PromptInputTextarea, PromptInputToolbar, PromptInputTool, PromptInputSubmit, usePromptInput }
