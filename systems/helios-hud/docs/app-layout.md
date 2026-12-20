# AppLayout

`import { … } from "@/components/helios/app-layout"` · source: `components/helios/app-layout.tsx`

Tactical HUD console shell: 248px (--hh-rail-w) left导轨 Sidebar + 1.5px bracketed main telemetry viewport
on a 24px wireframe grid (.hh-hud-grid). Below md, the sidebar collapses into a slide-in rail opened by SidebarTrigger.
Usage: <AppLayout><AppLayoutSidebar>…</AppLayoutSidebar><AppLayoutMain><AppLayoutHeader title="Ops" /><AppLayoutContent>…</AppLayoutContent></AppLayoutMain></AppLayout>

The Sidebar rail, sticky to the viewport height on desktop. Takes every Sidebar prop.

Main telemetry viewport container with Relic padding and corner brackets.

Console title band: mobile rail trigger, Chakra Petch uppercase heading, mono // description, right action dock.

Main body stack under the header with 16px Relic panel spacing.

## Exports

`AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent`

## Built on

[sidebar](sidebar.md)

Props not listed here: read the type annotations in the source file.
