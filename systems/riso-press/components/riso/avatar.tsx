"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Riso Press
 * Circular ink portrait framed in a 2px soy-ink stroke (23 / 30 / 44 px) with condensed Antonio monogram fallback;
 * `ink` prints solid drum-1 carmine with a 2px federal blue misregistration offset.
 * <Avatar ink><AvatarFallback>ST</AvatarFallback></Avatar>
 */
function Avatar({
  className,
  size = "default",
  ink = false,
  ...props
}: AvatarPrimitive.Root.Props & { size?: "sm" | "default" | "lg"; ink?: boolean }) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      data-ink={ink || undefined}
      className={cn(
        "group/avatar relative inline-flex size-(--dr-ctl-h-sm) shrink-0 overflow-hidden rounded-full border-2 border-(--dr-rule) bg-surface-2 font-dr-display text-[13px] leading-none font-bold tracking-[0.04em] text-foreground uppercase select-none data-ink:bg-primary data-ink:text-primary-foreground data-ink:shadow-[2px_2px_0_0_var(--dr-ink-blue)] data-[size=lg]:size-[44px] data-[size=lg]:text-[18px] data-[size=sm]:size-(--dr-ctl-h-xs) data-[size=sm]:text-[10px]",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return <AvatarPrimitive.Image data-slot="avatar-image" className={cn("aspect-square size-full object-cover", className)} {...props} />
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn("flex size-full items-center justify-center", className)}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="avatar-group" className={cn("flex *:not-first:-ml-[6px]", className)} {...props} />
}

function AvatarGroupCount({ className, size = "default", ...props }: React.ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      data-size={size}
      className={cn(
        "dr-num inline-flex size-(--dr-ctl-h-sm) shrink-0 items-center justify-center rounded-full border-2 border-(--dr-rule) bg-foreground text-[10px] font-bold text-background data-[size=lg]:size-[44px] data-[size=lg]:text-[12px] data-[size=sm]:size-(--dr-ctl-h-xs) data-[size=sm]:text-[9px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
