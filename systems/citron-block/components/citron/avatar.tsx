"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Citron Block
 * Circular 40px identity medallion (32px sm, 52px lg) measured from the kit: 2px solid black border,
 * hard 2px drop shadow, bold DM Sans initials fallback. `ink` fills the medallion with solid citron and black text.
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
        "group/avatar relative inline-flex size-[40px] shrink-0 overflow-hidden rounded-full border-2 border-border bg-card text-[14px] leading-[20px] font-bold text-foreground shadow-cb-tight select-none data-ink:bg-primary data-ink:text-primary-foreground data-[size=lg]:size-[52px] data-[size=lg]:text-[16px] data-[size=sm]:size-[32px] data-[size=sm]:text-[12px]",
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
      className={cn("flex size-full items-center justify-center uppercase", className)}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="avatar-group" className={cn("flex items-center *:not-first:-ml-[10px]", className)} {...props} />
}

function AvatarGroupCount({ className, size = "default", ...props }: React.ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      data-size={size}
      className={cn(
        "inline-flex size-[40px] shrink-0 items-center justify-center rounded-full border-2 border-border bg-paper-alt font-cb-mono text-[12px] font-bold text-foreground shadow-cb-tight data-[size=lg]:size-[52px] data-[size=lg]:text-[14px] data-[size=sm]:size-[32px] data-[size=sm]:text-[11px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
