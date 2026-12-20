"use client"

import * as React from "react"
import { ArrowUpIcon, SquareIcon } from "lucide-react"

import { Button } from "@/components/helios/button"
import { cn } from "@/lib/utils"

/**
 * PromptInput · Helios HUD
 * Tactical dispatch command console: 1.5px .hh-field housing with corner brackets (.hh-brackets),
 * full primary gold perimeter lock on textarea focus, Azeret Mono command entry, 1px hairline toolbar,
 * and a double-chamfered 34px (.hh-primary) transmit key.
 * Usage: <PromptInput onSubmit={send}><PromptInputTextarea placeholder="DIRECTIVE…" /><PromptInputToolbar><PromptInputTool>RING-0</PromptInputTool><PromptInputSubmit /></PromptInputToolbar></PromptInput>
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
          "hh-brackets hh-field grid w-full rounded-none border-(length:--hh-frame) border-input bg-card font-hh-mono text-hh-body transition-[border-color,box-shadow] duration-(--hh-hover) ease-hh has-[textarea:focus-visible]:border-primary has-[textarea:focus-visible]:shadow-[inset_0_0_0_1px_var(--primary)] data-disabled:opacity-50",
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
      aria-label={props["aria-label"] ?? "Command"}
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
        "block min-h-(--hh-ctl) w-full resize-none bg-transparent px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-body leading-[1.55] text-foreground outline-none placeholder:font-hh-mono placeholder:text-hh-label placeholder:tracking-[0.06em] placeholder:uppercase placeholder:text-faint disabled:cursor-not-allowed",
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
      className={cn(
        "flex items-center gap-(--hh-gap-led) border-t-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad-chip) py-(--hh-gap-led)",
        className
      )}
      {...props}
    />
  )
}

function PromptInputTool({ className, type = "button", ...props }: React.ComponentProps<typeof Button>) {
  return <Button data-slot="prompt-input-tool" type={type} variant="outline" size="sm" className={className} {...props} />
}

function PromptInputSubmit({ className, children, disabled: disabledProp, ...props }: React.ComponentProps<"button">) {
  const { value, loading, disabled, onStop } = usePromptInput()
  const stop = loading && !!onStop
  const blocked = disabledProp || disabled || (!stop && (loading || !value.trim()))

  return (
    <button
      data-slot="prompt-input-submit"
      type={stop ? "button" : "submit"}
      aria-label={stop ? "Abort" : "Transmit"}
      disabled={blocked}
      onClick={stop ? onStop : undefined}
      className={cn(
        "hh-primary hh-press ml-auto grid h-(--hh-ctl) min-w-[38px] shrink-0 cursor-pointer place-items-center px-(--hh-gap-led) outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:-outline-offset-4 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-35 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      {children ?? (stop ? <SquareIcon aria-hidden className="size-3! fill-current" /> : <ArrowUpIcon aria-hidden />)}
    </button>
  )
}

export { PromptInput, PromptInputTextarea, PromptInputToolbar, PromptInputTool, PromptInputSubmit, usePromptInput }
