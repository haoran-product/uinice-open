"use client"

/**
 * PromptInput · Linen Echo
 * Signature 52px 26px-radius floating capsule composer (.le-capsule) framed by the 3-layer 6%
 * optical ring shadow, paired with 32px outline utility buttons and a 36px circular send orb.
 */

import * as React from "react"
import { ArrowUpIcon, SquareIcon } from "lucide-react"

import { Button } from "@/components/linen/button"
import { cn } from "@/lib/utils"

type PromptCtxValue = {
  value: string
  setValue: (v: string) => void
  submit: () => void
  onStop?: () => void
  loading: boolean
  disabled: boolean
}

const PromptCtx = React.createContext<PromptCtxValue | null>(null)

function usePromptInput() {
  const ctx = React.useContext(PromptCtx)
  if (!ctx) throw new Error("PromptInput subcomponents must be used inside <PromptInput>")
  return ctx
}

function PromptInput({
  className,
  value: controlled,
  defaultValue = "",
  onValueChange,
  onSubmit,
  onStop,
  loading = false,
  disabled = false,
  clearOnSubmit = true,
  children,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSubmit?: (value: string) => void
  onStop?: () => void
  loading?: boolean
  disabled?: boolean
  clearOnSubmit?: boolean
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const value = controlled ?? internal

  const setValue = React.useCallback(
    (next: string) => {
      if (controlled === undefined) setInternal(next)
      onValueChange?.(next)
    },
    [controlled, onValueChange]
  )

  const submit = React.useCallback(() => {
    const trimmed = value.trim()
    if (!trimmed || disabled || loading) return
    onSubmit?.(trimmed)
    if (clearOnSubmit) setValue("")
  }, [value, disabled, loading, onSubmit, clearOnSubmit, setValue])

  return (
    <PromptCtx.Provider value={{ value, setValue, submit, onStop, loading, disabled }}>
      <form
        data-slot="prompt-input"
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className={cn(
          "le-capsule flex w-full flex-col gap-[6px] px-[14px] py-[8px]",
          className
        )}
        {...props}
      >
        {children}
      </form>
    </PromptCtx.Provider>
  )
}

function PromptInputTextarea({
  className,
  maxHeight = 180,
  placeholder = "Draft a gallery audio stop or ask the curatorial planner...",
  onKeyDown,
  ...props
}: React.ComponentProps<"textarea"> & { maxHeight?: number }) {
  const { value, setValue, submit, disabled } = usePromptInput()
  const ref = React.useRef<HTMLTextAreaElement>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(maxHeight, Math.max(28, el.scrollHeight))}px`
  }, [value, maxHeight])

  return (
    <textarea
      ref={ref}
      rows={1}
      data-slot="prompt-input-textarea"
      disabled={disabled}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault()
          submit()
        }
        onKeyDown?.(e)
      }}
      placeholder={placeholder}
      className={cn(
        "w-full resize-none bg-transparent px-[4px] py-[4px] font-le-sans text-[14px] leading-[20px] text-foreground placeholder:text-(--le-faint) focus:outline-none disabled:opacity-40",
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
      className={cn("flex items-center justify-between gap-[8px]", className)}
      {...props}
    />
  )
}

function PromptInputTool({
  className,
  type = "button",
  variant = "ghost",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="prompt-input-tool"
      type={type}
      variant={variant}
      size={size}
      className={cn("rounded-full", className)}
      {...props}
    />
  )
}

function PromptInputSubmit({
  className,
  children,
  disabled: disabledProp,
  ...props
}: React.ComponentProps<"button">) {
  const { value, loading, disabled, onStop } = usePromptInput()
  const canSend = value.trim().length > 0 && !disabled && !disabledProp

  if (loading) {
    return (
      <button
        type="button"
        data-slot="prompt-input-submit"
        onClick={onStop}
        aria-label="Stop response"
        className={cn("le-orb-btn le-press le-focus shrink-0 cursor-pointer", className)}
        {...props}
      >
        {children ?? <SquareIcon className="size-[12px] fill-current" />}
      </button>
    )
  }

  return (
    <button
      type="submit"
      data-slot="prompt-input-submit"
      disabled={!canSend}
      aria-label="Send message"
      className={cn(
        "le-orb-btn le-press le-focus shrink-0 cursor-pointer",
        !canSend && "pointer-events-none",
        className
      )}
      {...props}
    >
      {children ?? <ArrowUpIcon className="size-[16px]" />}
    </button>
  )
}

export {
  PromptInput,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTool,
  PromptInputSubmit,
  usePromptInput,
}
