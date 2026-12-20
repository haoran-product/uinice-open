"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Cyanotype Plan
 * Circular blueprint badge (.hb-indicator, 1px --hb-rule perimeter, sizes: sm 26px, default 36px matching .fig Indicator,
 * lg 48px) with IBM Plex Mono  initials. `ink` fills solid primary blueprint ink with AAA contrast.
 * AvatarGroup overlaps circles by 8px with crisp card cutout rings.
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
        "hb-indicator group/avatar relative size-(--hb-h-ind) overflow-hidden border border-(--hb-rule) bg-(--hb-well)  text-foreground select-none data-ink:border-primary data-ink:bg-primary data-ink:text-primary-foreground data-[size=lg]:size-[48px] data-[size=lg]:text-[14px] data-[size=sm]:size-(--hb-h-pill) data-[size=sm]:text-[10px]",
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
      className={cn("grid size-full place-items-center leading-none", className)}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn("flex items-center *:ring-2 *:ring-card *:not-first:-ms-[8px]", className)}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      data-size={size}
      className={cn(
        "hb-indicator size-(--hb-h-ind) border border-dashed border-(--hb-dash) bg-(--hb-well) text-[11px] text-muted-foreground ring-2 ring-card data-[size=lg]:size-[48px] data-[size=lg]:text-[13px] data-[size=sm]:size-(--hb-h-pill) data-[size=sm]:text-[10px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
