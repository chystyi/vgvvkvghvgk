# RTP brand assets

## Mark (primary, used on the site)

**Quarter → square.** A disc stands for time. Its first quarter (twelve to
three on a clock) has left the circle and become a square: time taken out of
routine and turned into value. There's no clock hands and no growth arrow; the
idea lives in the construction itself.

- Construction (32-unit box, `lib/mark.ts`): disc centre (14.75, 17.25),
  r = 11.75; square side = r, offset from the cut by a 2.5-unit gap along the diagonal.
  The square deliberately has more area than the quarter it replaced.
- The same geometry drives the hero graphic, the process glyphs and the Open Graph image.
- Wordmark: "RTP" outlined from Geist SemiBold (cap height 16 units). No font needed.
- Duo variant: ink disc + brand-red square. Red is used for the square only.
- Minimum size: 16 px for the mark, 64 px wide for the lockup.
- Clear space: at least the gap × 4 on every side.

| File (`public/brand/`) | Use |
| --- | --- |
| `rtp-logo-duo.svg` | Primary lockup on light backgrounds |
| `rtp-logo.svg` | Monochrome (ink) |
| `rtp-logo-white.svg` | On ink / photos |
| `rtp-logo-red.svg` | Single-colour muted-red applications |
| `rtp-mark*.svg` | Standalone symbol (ink / duo / red / white) |
| `rtp-mark-512.png` | Avatars (Telegram, Meta, Google) |
| `rtp-wordmark.svg` | Text-only placements |
| `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` | Browser icons (SVG adapts to dark mode) |

## Earlier concepts (superseded, kept for reference)

`brand/concepts.html` shows the first round: A — clock with a rising hand,
B — hourglass, C — steps and dial. They were replaced in the redesign because
they read as generic clock/chart icons. The current mark is `concepts/d-quarter-square.svg`.

## Colours

| Token | Hex | Role |
| --- | --- | --- |
| Black | `#090909` | Text, primary buttons, mark, dark sections |
| White | `#FFFFFF` | Background |
| Brand red | `#78464B` | One accent per composition (≈ 7.9:1 on white) |
| Grid & borders | `#EAEAEA` | Hairlines and the 40-unit grid |
| Secondary text | `#666666` | Supporting copy (5.7:1 on white) |

No gradients, glows, coloured shadows or extra hues. Tailwind's default palette
is disabled in `app/globals.css`, so only these colours exist in code.

## Typography

Geist Sans, self-hosted from the `geist` package, with full Ukrainian coverage
(Ґ Є І Ї, ’, ₴). Headlines: semibold, tight tracking (−0.045 to −0.055 em).
