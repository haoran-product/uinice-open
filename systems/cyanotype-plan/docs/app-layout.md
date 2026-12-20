# AppLayout

`import { … } from "@/components/cyanotype/app-layout"` · source: `components/cyanotype/app-layout.tsx`

Blueprint drafting shell on the 28px coordinate grid (.hb-grid): a 244px (--hb-side-w) Sidebar artboard beside
a main .hb-board workspace with a 24px .hb-chrome sheet bar, 20px margins, and a 0.5px ruled header band.
Below md the rail collapses into a drawer triggered by SidebarTrigger in AppLayoutHeader.
  <AppLayout>
    <AppLayoutSidebar><SidebarHeader … /><SidebarContent>…</SidebarContent><SidebarFooter … /></AppLayoutSidebar>
    <AppLayoutMain>
      <AppLayoutHeader title="Drawing Register" description="42 active sheets · Rev 04"><Button>Issue sheet</Button></AppLayoutHeader>
      <AppLayoutContent>…</AppLayoutContent>
    </AppLayoutMain>
  </AppLayout>

Sticky 244px blueprint sidebar rail on desktop. Accepts every Sidebar prop.

Main workspace artboard (.hb-board) framed with a 24px .hb-chrome titlebar and 20px blueprint padding.

Blueprint sheet header: drawer trigger on mobile, 25px Space Grotesk title, mono description, right actions, 0.5px bottom rule.

Page body under the header: sections stacked on a 20px blueprint rhythm.

## Exports

`AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent`

## Built on

[sidebar](sidebar.md)

Props not listed here: read the type annotations in the source file.
