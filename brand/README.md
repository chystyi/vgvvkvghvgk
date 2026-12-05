# RTP brand assets

## Mark (primary, used on the site)

**Concept A — "Routine → Profit clock".** A clock face whose hands draw a flat
line (routine) that turns upward (profit). Time, automation and financial value
in one geometric gesture, without a dollar sign or a literal chart.

- Construction: 32-unit grid, ring r = 12.5, stroke 3, hands `M8.5 18 H16 L22.5 9.5`.
- Wordmark: "RTP" outlined from Geist SemiBold (cap height 16 units). No font needed.
- Duo variant: ink ring + brand-red hand. Use red for the hand only, never the ring alone.
- Minimum size: 16 px (favicon) for the mark, 64 px wide for the lockup.
- Clear space: at least half the ring's diameter on every side.

| File (`public/brand/`) | Use |
| --- | --- |
| `rtp-logo.svg` / `rtp-logo-duo.svg` | Primary lockup on light backgrounds |
| `rtp-logo-white.svg` | On ink / photos |
| `rtp-logo-red.svg` | Single-colour brand applications |
| `rtp-mark*.svg` | Avatars, favicon, small spaces (ink / red / white / duo) |
| `rtp-wordmark.svg` | Text-only placements |
| `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` | Browser icons (SVG adapts to dark mode) |

## Alternative concepts (kept for founder review)

Open `brand/concepts.html` in a browser to compare all three side by side at
large and favicon sizes.

- **B — Hourglass → value** (`concepts/b-hourglass-value.svg`): the upper chamber
  is outlined (time spent), the lower chamber is solid (value kept). The boldest
  silhouette at 16 px; the risk is that hourglasses also read as "waiting".
- **C — Steps & dial** (`concepts/c-steps-dial.svg`): two rising blocks finished
  by a quarter-dial sweep. Readable, but closest to a generic chart icon.

To switch the site to another concept, replace the two paths in
`components/ui/Logo.tsx`, `lib/og.tsx`, `app/icon.svg`, and regenerate PNG/ICO.

## Colours

| Token | Hex | Role |
| --- | --- | --- |
| Ink | `#101010` | Text, primary buttons, mark |
| White | `#FFFFFF` | Background |
| Brand red | `#8C4148` | Accent only: emphasis, active states, diagrams (7.1:1 on white — AA for all text) |
| Neutral | `#F4F4F4` | Alternate section background, reserved surfaces |
| Border | `#E5E5E5` | Hairlines |
| Secondary text | `#666666` | Supporting copy (5.7:1 on white) |

Tailwind's default palette is disabled in `app/globals.css`, so only these colours exist in code.

## Typography

Geist Sans (interface, headings, body) and Geist Mono (indices, labels, diagrams),
self-hosted from the `geist` package. Full Ukrainian coverage verified, including
Ґ Є І Ї, the apostrophe ’ and ₴.
