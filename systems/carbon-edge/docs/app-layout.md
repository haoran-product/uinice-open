# AppLayout

`import { … } from "@/components/carbon/app-layout"` · source: `components/carbon/app-layout.tsx`

Measured IBM Carbon v11 UI Shell layout: flush 256px left panel (.ce-shell-nav) docked edge-to-edge against the main workspace with 1px structural rules and zero floating outer card gutters.
AppLayoutHeader renders a full-bleed Carbon heading-04 (28px/36px Regular) band separated by a 1px bottom divider.
  <AppLayout>
    <AppLayoutSidebar><SidebarHeader … /><SidebarContent>…</SidebarContent><SidebarFooter … /></AppLayoutSidebar>
    <AppLayoutMain>
      <AppLayoutHeader title="Orders" description="1,284 this month"><Button>New order</Button></AppLayoutHeader>
      <AppLayoutContent>…</AppLayoutContent>
    </AppLayoutMain>
  </AppLayout>

Flush sticky 256px left panel spanning the full viewport height.

Edge-to-edge main workspace region without floating SaaS card margins.

Carbon page title band with 28px/36px heading-04 type, 12px mono description, and 1px bottom rule.

Main workspace body stacked on Carbon's 24px vertical rhythm.

## Exports

`AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent`

## Built on

[sidebar](sidebar.md)

Props not listed here: read the type annotations in the source file.
