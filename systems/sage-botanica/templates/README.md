# Sage Botanica · Page Templates

Four full pages built strictly from Sage Botanica's components and tokens. Each is a self-contained Next.js App Router page: copy the file to your route and swap the demo arrays at the top for your own data (demo merchant: Marlo Market).

| Template | What it showcases | Suggested route |
|---|---|---|
| `dashboard/page.tsx` | Orders back office: open `.sb-botanical-canvas`, flat `244px` sidebar, `46px` live search (`⌘K`), CSV export, leaf-cut new-order dialog, 4 KPIs (two `.sb-canopy-tile` deep-sage tiles + two sage-wash tiles), revenue `AreaChart`, sage-wash `DonutChart`, filterable orders table, mobile `.sb-dock` | `app/orders/page.tsx` |
| `assistant/page.tsx` | Botanical AI chat: `244px` conversation list, leaf-vein header with `21px` `.sb-pill` badge, tool call, chain-of-thought reasoning, file attachments, leaf-cut `PromptInput` composer | `app/assistant/page.tsx` |
| `settings/page.tsx` | Workspace settings: flat `14px` card sections, `46px` stem-lined inputs with inline validation, `RadioCards` with `.sb-scoop` price bays, dew-tinted `Switch` rows, warm-clay danger zone + leaf-cut confirm dialog, save toast | `app/settings/page.tsx` |
| `landing/page.tsx` | Marketing showcase: stem-tab `Navbar`, asymmetric `41px` `.sb-leaf-cut` hero with Sage Botanica spec triad and `54px` CTA bar, warm `.sb-clay-banner` strip, customer row, 6-column live component bento, clean footer | `app/page.tsx` |

## Rules they follow

- Imports come only from `@/components/sage/*`, `@/lib/utils`, `react`, and `lucide-react`. Copy `components/sage/` and `styles/sage/` into your project first.
- Pages sit directly on `.sb-botanical-canvas` (`bg-background` with subtle botanical ring watermarks) — no double grey floating frames and zero drop shadows on cards or controls.
- Primary actions use solid herbal sage (`Button` default, `.sb-cta`). Secondary controls use `--sb-leaf` tonal wash (`.sb-leaf-btn`). Hero metrics use `.sb-canopy-tile` (`tone="gold"`).
- Section kickers use `.sb-kicker` (`12px` uppercase Plus Jakarta Sans) and micro-specs use `.sb-spec-label` (`9px` uppercase); display headlines use Outfit (`.sb-display`).
- All colours pull from `tokens.css` so light misty sage and dark forest canopy work automatically (`dark` class on `<html>`).
- Every page adapts cleanly down to mobile (`390px`), collapsing app sidebars into edge drawers (`SidebarTrigger`) and surfacing the `28px`-rounded `.sb-dock` where appropriate.
- `settings/page.tsx` mounts its own `<Toaster>`. If your root layout already renders one, remove the duplicate.
- Navigation links use plain `href` strings (`/orders`, `/settings/members` …); point them at your routes or pass `render={<Link href="…" />}`.
