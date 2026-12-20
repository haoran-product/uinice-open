"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Helve Foundry
 * Circular 1px ink-bordered monogram disc (.ha-monogram: sm 28px, default 35px, lg 44px) with bold IBM Plex
 * Mono initials. `ink` flips to cadmium yellow with AAA carbon lettering; AvatarGroup overlaps by 6px.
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
        "ha-monogram group/avatar size-(--ha-ctl-sm) text-[11px] data-[size=lg]:size-(--ha-ctl-md) data-[size=lg]:text-[13px] data-[size=sm]:size-(--ha-ctl-xs) data-[size=sm]:text-[10px]",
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
  return <AvatarPrimitive.Fallback data-slot="avatar-fallback" className={cn("grid size-full place-items-center", className)} {...props} />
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
        "ha-monogram ha-num size-(--ha-ctl-sm) bg-foreground text-[11px] text-background data-[size=lg]:size-(--ha-ctl-md) data-[size=lg]:text-[13px] data-[size=sm]:size-(--ha-ctl-xs) data-[size=sm]:text-[10px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
