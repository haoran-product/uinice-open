"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

/**
 * Avatar · Cerulean Air
 * Measured from Cerulean Air's 40px circular header avatar: default 40px (sm 30px, lg 48px), 13px Outfit Regular initials,
 * `ink` applies the cerulean-to-teal atmospheric gradient (.ca-atmos-dot) with crisp white initials, and optional `status`
 * renders a white-ringed presence indicator dot.
 */
const statusTone = {
  online: "bg-(--ca-up)",
  away: "bg-(--ca-warn)",
  busy: "bg-(--ca-down)",
} as const

function Avatar({
  className,
  size = "default",
  ink = false,
  status,
  children,
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "sm" | "default" | "lg"
  ink?: boolean
  status?: keyof typeof statusTone
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      data-ink={ink || undefined}
      className={cn(
        "group/avatar relative inline-flex size-[40px] shrink-0 rounded-full bg-(--ca-sunken) font-ca-display text-[13px] font-normal text-foreground ring-[2px] ring-card select-none data-[size=lg]:size-[48px] data-[size=lg]:text-[15px] data-[size=sm]:size-[30px] data-[size=sm]:text-[11px]",
        ink && "ca-atmos-dot shadow-ca-soft",
        className
      )}
      {...props}
    >
      <span className="flex size-full overflow-hidden rounded-full">{children}</span>
      {status && (
        <span
          aria-label={status}
          data-slot="avatar-status"
          className={cn(
            "absolute right-0 bottom-0 size-[10px] rounded-full ring-[2px] ring-card group-data-[size=sm]/avatar:size-[8px]",
            statusTone[status]
          )}
        />
      )}
    </AvatarPrimitive.Root>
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
  return <div data-slot="avatar-group" className={cn("flex items-center *:not-first:-ml-[10px]", className)} {...props} />
}

function AvatarGroupCount({ className, size = "default", ...props }: React.ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return (
    <span
      data-slot="avatar-group-count"
      data-size={size}
      className={cn(
        "inline-flex size-[40px] shrink-0 items-center justify-center rounded-full bg-(--ca-tint) font-ca-display text-[12px] font-medium text-(--ca-tint-ink) ring-[2px] ring-card tabular-nums data-[size=lg]:size-[48px] data-[size=lg]:text-[14px] data-[size=sm]:size-[30px] data-[size=sm]:text-[11px]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount }
