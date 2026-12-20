# Riso Press · page templates

Four complete print-editorial pages built only from the pack's components. Each file is a self-contained React client page (`"use client"`): copy it to the route you want, then swap the demo data at the top of the file for yours. The demo pressroom is **Kiln & Drum Press**.

| Template | Print archetype | What it shows | Copy to |
|---|---|---|---|
| `dashboard/page.tsx` | Broadsheet front page | Bleeding 4-ink ribbon, folio masthead with search and actions, running-head section index, 4-column ruled KPI band (1 reversed `.dr-stat-band` hero KPI), filterable edition ledger (`Table` + `Segment`), press notes rail (`Progress`), right-edge proof `Sheet` with `Timeline`, `.dr-colophon` footer | `app/press-queue/page.tsx` |
| `assistant/page.tsx` | Printed interview transcript | Left margin index (`--dr-index-w` 248px) of separation jobs + halftone LPI `Slider`, single-measure Q&A transcript (`ChatMessage` + inline ink `Progress` bars), perforated tear-off reply slip with `.dr-tag` prompt recipes and `PromptInput` | `app/ink-lab/page.tsx` |
| `settings/page.tsx` | Pressroom order form | Numbered specification sheet: 01 / 02 / 03 `.dr-step` discs in the left gutter, 3px section head rules, underline form-line `Input` / `Textarea` / `Select`, `RadioCards` cotton stock selector, registration drift `Slider`, `Switch` pre-flight rows, `.dr-stat-band` summary, confirmation `Alert` | `app/calibration/page.tsx` |
| `landing/page.tsx` | Risograph poster | Running-head navbar, `.dr-sunburst` rays behind a 180px overprinted `.dr-poster` headline and rotated `.dr-sticker`, `.dr-stat-band`, ruled 2-column live drum specimen (`Segment` + `Progress`) and spot-ink matrix, numbered 3-step `.dr-step` workflow, selectable edition tickets, `.dr-colophon` | `app/page.tsx` |

## Rules they follow

- **Strict imports**: only `@/components/riso/*`, `@/lib/utils`, `react`, and `lucide-react`. Copy `components/riso/` and `styles/riso/` into your project first.
- **Shared print measure**: every template opens on `dr-grain min-h-screen bg-background text-foreground` with `max-w-[1180px] px-(--dr-page-margin) pb-[32px] pt-[32px]`, a bleeding `.dr-ribbon .dr-ribbon-bleed` at the top edge, a `.dr-folio` line, and `3px` ink head rules (`border-b-[3px]` / `border-t-[3px]`).
- **Print layout, not SaaS card grids**: sections split with `.dr-columns` (1px ink hairlines at 40% opacity, collapsing cleanly on phones), not floating rounded card grids or blurred drop shadows.
- **Measured typography**: upright condensed **Antonio** (`.dr-display`, `.dr-poster`) for headlines and big figures, **Work Sans** (14px / 1.5) for body copy, and **Spline Sans Mono** (`.dr-kicker`, `.dr-label`, `.dr-folio`, `.dr-colophon`, `.dr-num`) for metadata, indices, and tabular data.
- **Light and dark from tokens**: zero hard-coded hex colours in JSX. Toggle `dark` on `<html>` to switch between 170gsm uncoated cream stock and black-stock proofing.
- **Responsive down to 375px**: columns stack along 1px top rules, horizontal nav strips scroll cleanly inside the margin without widening the viewport, and every button/control executes a real demo interaction.
