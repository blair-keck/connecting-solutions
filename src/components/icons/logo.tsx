type LogoMarkProps = {
  className?: string;
};

/**
 * The Connecting Solutions "Confluence" monogram: an open C whose gap is
 * resolved by a nested S at half its radius. Single stroke weight, drawn with
 * `currentColor` so it inherits text color in any context or theme.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M28 13 A12.1 12.1 0 1 0 28 35" />
        <path d="M27 14 A5 5 0 0 1 27 24 A5 5 0 0 0 27 34" />
      </g>
    </svg>
  );
}
