import { confluenceMarkPaths } from "@/lib/brand";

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
        {confluenceMarkPaths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
