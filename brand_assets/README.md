# Connecting Solutions — Brand Assets

The visual identity for Connecting Solutions LLC. The mark is the **Confluence**
CS monogram: an open **C** whose gap is resolved by a nested **S** — "the S connects
what the C leaves open." Single stroke weight, engineered proportions (2:1 radius).

Designed **single-color first** — it works in black, white, or Deep Indigo before it
relies on any color.

## Files

| File | Use it for |
| --- | --- |
| `mark.svg` | The symbol alone, in ink (`#0F172A`). On light backgrounds. |
| `mark-white.svg` | The symbol in white. On dark or Deep Indigo backgrounds. |
| `mark-indigo.svg` | The symbol in Deep Indigo (`#4338CA`). On white, for a brand-forward moment. |
| `lockup.svg` | Mark + wordmark (live text). Web use, where the Geist font can load. |
| `lockup-white.svg` | The live-text lockup for dark backgrounds. |
| `lockup-outlined.svg` | Mark + wordmark with the text **converted to outlines** (Geist). Font-independent — use this for print, hand-off, business cards, decks, and anywhere the font isn't installed. |
| `lockup-outlined-white.svg` | The outlined lockup for dark backgrounds. |
| `app-icon-indigo.svg` | Filled Deep Indigo rounded tile + white mark. **Favicon**, browser tab, LinkedIn / GitHub avatar, app icon. |
| `app-icon-ink.svg` | The same tile in ink, for contexts that want a neutral avatar. |

The live favicon at `src/app/icon.svg` is the same artwork as `app-icon-indigo.svg`.

## Raster exports (`png/`)

High-resolution PNGs are provided in `png/` for platforms that won't accept SVG
(some social profiles, older tools, email clients):

- `mark.png`, `mark-white.png`, `mark-indigo.png` — 1024×1024, transparent.
- `app-icon-indigo.png` (1024), plus `-512` and `-180` sizes; `app-icon-ink.png` (1024).
- `lockup.png`, `lockup-white.png` — 1600px wide, transparent. Rendered from the
  **outlined** (Geist) lockup, so the wordmark is exact.
- `lockup-outlined.png`, `lockup-outlined-white.png` — same artwork, explicitly named.

All PNGs are pixel-exact: the marks and app-icons are pure vector, and the lockup
rasters come from the outlined (Geist) SVG, so no font needs to be installed to
reproduce them.

## Color

| Purpose | Name | Hex |
| --- | --- | --- |
| Primary | Deep Indigo | `#4338CA` |
| Hover | Indigo 800 | `#3730A3` |
| Accent | Sky Blue | `#0EA5E9` |
| Text | Slate 900 | `#0F172A` |
| Muted text | Slate 600 | `#475569` |
| Border | Slate 200 | `#E2E8F0` |
| Surface | Slate 50 | `#F8FAFC` |
| Background | White | `#FFFFFF` |

Dark mode: background `#020617`, surface `#0F172A`, text `#F8FAFC`, muted `#94A3B8`,
Deep Indigo lightens to `#818CF8`.

**Indigo carries the UI (links, accents, the app-icon tile) — not the mark.** The mark
stays single-color.

## Typography

- **Wordmark & display** — Geist (or Bricolage Grotesque, as used on the site headings)
- **Body** — Geist Sans
- **Data / labels** — Geist Mono

All open-source (SIL OFL), self-hosted via `next/font`.

## Usage notes

- **Clear space**: keep space equal to the height of the mark's opening around the logo.
- **Minimum size**: the mark holds down to 16px; below that use the filled app-icon tile.
- **Don't**: recolor the mark to arbitrary hues, add gradients/shadows, stretch, or rotate it.
- The marks are single-weight **stroked** paths — scale freely; they stay crisp at any size.
- The lockups use live `<text>` for the wordmark (needs Bricolage Grotesque / Geist to render
  exactly). **For print or hand-off, convert the text to outlines** (Illustrator: Type →
  Create Outlines) so it renders without the font installed.
