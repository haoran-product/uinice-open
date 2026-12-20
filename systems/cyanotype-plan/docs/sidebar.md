# Sidebar

`import { … } from "@/components/cyanotype/sidebar"` · source: `components/cyanotype/sidebar.tsx`

244px (--hb-side-w) architectural blueprint navigation artboard (.hb-board, 8px radius, 1px --hb-rule border).
Workspace header carries a 36px circular indicator disc and 0.5px divider; group labels use uppercase IBM Plex Mono
coordinates (.hb-coord); active nav items lock with full-perimeter 1px primary border + soft cyan wash (.hb-selected —
never a left vertical accent bar).

  <SidebarProvider><div className="grid md:grid-cols-[244px_1fr]">
    <Sidebar><SidebarHeader name="Kōzō Studio" caption="Pro workspace" logo="M" />
      <SidebarContent><SidebarGroup><SidebarGroupLabel>Main</SidebarGroupLabel>
        <SidebarItem render={<Link href="/sheets" />} icon={<Box />} count={12} active>Sheets</SidebarItem>
      </SidebarGroup></SidebarContent>
      <SidebarFooter name="Hannah Lindholm" email="hannah@kozo-struct.io" /></Sidebar>
    <main>…<SidebarTrigger />…</main></div></SidebarProvider>

Read or change the mobile open state from anywhere inside <SidebarProvider>.

Hamburger that opens the sidebar on small screens. Hidden from md up. Needs <SidebarProvider>.

Workspace block with 36px blueprint indicator logo and 0.5px divider.

The scrolling middle row that holds groups and items. Renders a <nav>.

One nav row (36px --hb-h-ind). Renders an <a> when `href` is set, otherwise a <button>.

Signed-in user card separated by a 0.5px blueprint rule.

## Exports

`Sidebar`, `SidebarProvider`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `useSidebar`

## Built on

[avatar](avatar.md), [button](button.md)

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
