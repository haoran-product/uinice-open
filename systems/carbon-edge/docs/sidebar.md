# Sidebar

`import { … } from "@/components/carbon/sidebar"` · source: `components/carbon/sidebar.tsx`

Measured IBM Carbon v11 UI Shell Left Panel (.ce-shell-nav): flush 256px column with 1px right rule, 32px full-bleed navigation rows (16px horizontal padding), and Blue 10 tinted fill + 1px perimeter frame + semibold IBM Blue ink (.ce-nav-active) on the active item.
Collapses into a 0px sharp edge drawer below md triggered by <SidebarTrigger /> inside <SidebarProvider>.
  <SidebarProvider><div className="grid md:grid-cols-[256px_1fr]">
    <Sidebar><SidebarHeader name="Meridian Clearing" caption="Settlement console" logo="MC" />
      <SidebarContent><SidebarGroup><SidebarGroupLabel>Clearing</SidebarGroupLabel>
        <SidebarItem render={<Link href="/settlements" />} icon={<Box />} count={14} active>Settlements</SidebarItem>
      </SidebarGroup></SidebarContent>
      <SidebarFooter name="Claire Tan" email="c.tan@meridianclear.io" /></Sidebar>
    <main>…<SidebarTrigger />…</main></div></SidebarProvider>

Read or change the mobile open state from anywhere inside <SidebarProvider>.

Mobile drawer toggle button (hidden from md up). Needs <SidebarProvider>.

48px Carbon Gray 100 workspace header strip anchored to the top of the left panel.

Scrolling navigation list region inside the 256px left panel.

32px full-bleed Carbon UI Shell left-panel link with Blue 10 tinted active fill and 1px perimeter frame.

Bottom account block docked flush with a 1px top structural border.

## Exports

`Sidebar`, `SidebarProvider`, `SidebarTrigger`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarItem`, `SidebarFooter`, `useSidebar`

## Built on

[avatar](avatar.md), [button](button.md)

## Used in templates

`templates/assistant/page.tsx`, `templates/dashboard/page.tsx`, `templates/settings/page.tsx`

Props not listed here: read the type annotations in the source file.
