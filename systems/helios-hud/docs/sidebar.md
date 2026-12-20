# Sidebar

`import { … } from "@/components/helios/sidebar"` · source: `components/helios/sidebar.tsx`

Tactical HUD navigation rail: fixed --hh-rail-w (248px) width, 1.5px right frame, 34px (--hh-ctl) Azeret Mono uppercase items,
active row locks with warm amber wash + full 1.5px primary border + bold text (.hh-selected), and group labels render with a `// GROUP` prefix.
Usage: <SidebarProvider><Sidebar><SidebarHeader name="HELIOS" /><SidebarContent><SidebarGroup><SidebarGroupLabel>OPS</SidebarGroupLabel><SidebarItem active>Telemetry</SidebarItem></SidebarGroup></SidebarContent></Sidebar></SidebarProvider>

## Exports

`Sidebar`, `SidebarProvider`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `useSidebar`

## Built on

[avatar](avatar.md), [button](button.md)

Props not listed here: read the type annotations in the source file.
