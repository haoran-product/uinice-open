# AppLayout

`import { … } from "@/components/riso/app-layout"` · source: `components/riso/app-layout.tsx`

Broadsheet workspace shell: 248px (--dr-index-w) margin index rail next to an archival cream column split by a 1px hairline.
AppLayoutHeader closes with a 3px ink head rule, Antonio display title with blue ghost, and mono folio description.
<AppLayout><AppLayoutSidebar>…</AppLayoutSidebar><AppLayoutMain><AppLayoutHeader title="Press queue" /><AppLayoutContent>…</AppLayoutContent></AppLayoutMain></AppLayout>

Sticky 248px folio index column on desktop; drawer on phones.

Main broadsheet column with bleeding top margin and 32px desktop gutter.

Broadsheet masthead row: mobile trigger, 40px Antonio display headline, 10px mono folio note, 3px ink head rule.

Main editorial flow under the masthead with 18px vertical spacing.

## Exports

`AppLayout`, `AppLayoutSidebar`, `AppLayoutMain`, `AppLayoutHeader`, `AppLayoutContent`

## Built on

[sidebar](sidebar.md)

Props not listed here: read the type annotations in the source file.
