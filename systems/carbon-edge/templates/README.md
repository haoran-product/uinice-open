# Carbon Edge · page templates

Four full pages built only from the pack's components for **Meridian Clearing** (Cross-Border Clearing & Settlement Console). Each is one self-contained Next.js App Router page:
copy the file to the route you want, then swap the demo data at the top of the file for yours.

| Template | What it shows | Copy to |
|---|---|---|
| `dashboard/page.tsx` | Multi-currency clearing console: flush 256px sidebar, 48px rhythm header with live batch search, CSV export and batch release modal, 4 neutral Carbon KPI tiles, monochrome IBM Blue to Graphite T+0 throughput chart & currency donut, 48px-header settlement ledger with batch review bar | `app/settlements/page.tsx` |
| `assistant/page.tsx` | Meridian Reconciliation Copilot: conversation list, trace thread for batch `STL-20261214-SG09` with FX/fee variance tool call, adjustment entry drafting, thinking state, attachments, `.ce-field` composer | `app/copilot/page.tsx` |
| `settings/page.tsx` | Clearing operations & security settings: bank rail routing (Fedwire / SEPA Instant / FAST / BOJ-NET), HMAC & Ed25519 API key rotation, IP allowlist & dual-control policy toggles, danger zone confirm dialog | `app/settings/page.tsx` |
| `landing/page.tsx` | Meridian Clearing infrastructure site: 48px Gray 100 UI Shell navbar, 0px steel-grid hero, `99.995%` SLA / `42ms` latency band, idempotent webhook protocol code block, multi-region compliance node matrix, shell footer | `app/page.tsx` |

Rules they follow:

- Imports come only from `@/components/carbon/*`, `@/lib/utils`, `react` and `lucide-react`. Copy `components/carbon/` and `styles/carbon/` into your project first.
- Same Carbon UI Shell across app pages: flush 256px left panel (`.ce-shell-nav`) with 1px structural divider beside the main workspace; landing page anchors with the 48px Gray 100 `.ce-shell-header`.
- One IBM Blue primary action (`.ce-primary`, `#0f62fe`) per screen region; secondary actions use solid Carbon Gray 80 (`.ce-secondary`, `#393939` with white ink); all tiles stay on neutral stepped gray/white layers (zero full-bleed tinted KPI fills).
- Strictly monochrome IBM Blue to Graphite charts (`--chart-1…5`) and text-only status tags (zero status dots, zero left vertical bars, zero gradients).
- Colours come only from `tokens.css`, so light (`#ffffff` / `#f4f4f4`) and dark (`#161616` / `#262626`) both maintain ≥ WCAG AA contrast.
- Each page is responsive down to 390px phone width: the app sidebars turn into 0px drawers (`SidebarTrigger`), grids collapse with zero horizontal overflow.
- `settings/page.tsx` mounts its own `<Toaster>`. If your root layout already has one, remove it from the page.
