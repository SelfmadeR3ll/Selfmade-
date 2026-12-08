---
name: routeready-design
description: RouteReady's design system and screen rules. Use whenever building, restyling or reviewing any RouteReady page, component, email or marketing page, so everything looks like one professional product.
---

# RouteReady design system

**Feel:** dependable, fast, outdoorsy and professional, like a well-made work truck. Clean, not flashy.
Managers live in it all day on a laptop; drivers glance at it on a phone in the sun.

## Brand tokens (Tailwind theme)
| Token | Value | Use |
|---|---|---|
| `brand-900` | `#14532d` | Header, sidebar, primary text on light green |
| `brand-600` | `#15803d` | Primary buttons, active states, progress |
| `brand-50`  | `#f0fdf4` | Selected rows, active nav background |
| `ink`       | `#1c2420` | Body text |
| `muted`     | `#66706b` | Secondary text (never lighter: contrast must stay ≥ 4.5:1) |
| `line`      | `#e2e7e4` | Borders and dividers |
| `surface`   | `#f4f6f5` | App background; cards are white |
| Status | blue `#1d4ed8` scheduled · amber `#b45309` en route · green `#15803d` delivered · red `#b91c1c` failed/late | Always pair the color with a text label or icon |

Driver/route colors for the map (in order): `#15803d #1d4ed8 #b45309 #7c3aed #be123c #0e7490 #4d7c0f #c2410c`.

**Type:** Inter (or the system UI font). Sizes: 12 / 14 / 16 (body) / 20 / 24 / 30. Numbers in stats and tables use `tabular-nums`.
**Spacing:** a 4px scale; card padding 16 (mobile) or 24 (desktop). **Radius:** 8 for inputs and buttons, 12 for cards.
**Icons:** lucide-react, 20px, stroke 1.75. Emoji are not used in the real product UI.
**Shadows:** almost none. Use 1px borders; save a soft shadow for menus and dialogs.

## Layout
- **Manager app (desktop):** left sidebar (Today, Routes, Schedule, Team, Chat, Dashboard, Settings), a top bar with
  the date picker and company switcher, and content max-width 1280.
- **Manager app (phone):** the sidebar becomes a bottom tab bar with 5 items, the rest under "More".
- **Driver app:** a phone-first single column. Bottom tabs: Route · Clock · Chat · Me.
  The primary action is a full-width button at least **52px** tall, within thumb reach at the bottom.
- **Marketing site:** hero (one clear promise plus a product screenshot), 3 key benefits, how it works in 3 steps,
  industries, pricing, FAQ, call to action. Real product screenshots, never stock photos of trucks.

## Component rules
- Buttons: one primary per screen area. Labels are verbs ("Build routes", "Clock in"), never "Submit" or "OK".
- Tables: sticky header, row click opens details, and on phones the table becomes stacked cards.
- Forms: label above the field, helpful placeholder, the error shown under the field in plain words.
- Every list has an **empty state** (what this is, plus the one button that fills it), a **loading skeleton**, and an **error state with Retry**.
- Toasts confirm actions ("Route published to 4 drivers"). Destructive actions need a confirm dialog that names the thing.
- Live numbers (deliveries 18/32, who's clocked in) update in real time, with no refresh button needed.

## Dashboard and charts
- Range switch: Today · 7d · 14d · 30d as a segmented control. Show the change against the previous period ("+12%").
- KPI tiles first (deliveries, on-time %, failed, hours, deliveries per hour), then a day-by-day bar chart,
  then a per-driver table. Use the dataviz skill for chart styling.

## Accessibility
Contrast AA, visible focus rings, every input has a label, touch targets ≥ 44px, and nothing is conveyed by color alone.

## Before calling a screen done
Screenshot it at 390px and 1280px and check: alignment, spacing on the 4px scale, nothing overflowing,
states covered (empty, loading, error, long names), and that it looks like the same product as every other screen.
