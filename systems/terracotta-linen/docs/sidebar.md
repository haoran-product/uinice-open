# Sidebar

`import { … } from "@/components/terracotta/sidebar"` · source: `components/terracotta/sidebar.tsx`

Measured warm-linen sidebar: flush 256px warm linen column (#faf9f5) bounded on the right by a 0.5px 15%-ink
hairline (zero floating shadow). Features a 68px header, 24px group rhythm, 36px 8px-radius rows (12px gap, 1.5-stroke
icons), warm terracotta-wash active row framed by a 0.5px warm-terracotta hairline (.tl-nav-active), and a 69px hairline account footer.

Read or change the mobile open state from anywhere inside <SidebarProvider>.

Mobile drawer trigger (hidden from md up). Needs <SidebarProvider>.

68px workspace brand row. Pass name / caption / logo, or custom children.

Scrolling nav body with 24px group rhythm.

One 36px 8px-radius navigation row. Renders an <a> when `href` is set, otherwise a <button>.

69px account switcher footer separated by a 0.5px top hairline.

## Exports

`Sidebar`, `SidebarProvider`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `useSidebar`

## Built on

[avatar](avatar.md), [button](button.md)

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
