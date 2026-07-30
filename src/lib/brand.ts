/**
 * Brand geometry — the single source of truth for the "Confluence" monogram
 * (an open C whose gap is resolved by a nested S), on a 48×48 grid.
 *
 * Kept in a data-only module so build-time consumers (the Open Graph image
 * route) can share it without importing a React component.
 *
 * NOTE: `src/app/icon.svg` is a Next.js static-file convention and cannot import
 * this module — it necessarily carries its own copy of these paths. If the mark
 * changes here, update `icon.svg` (and `brand_assets/`) to match.
 */
export const confluenceMarkPaths = [
  "M28 13 A12.1 12.1 0 1 0 28 35",
  "M27 14 A5 5 0 0 1 27 24 A5 5 0 0 0 27 34",
];
