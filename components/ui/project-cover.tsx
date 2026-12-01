import type { ProjectSummary } from "@/lib/content";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  project: Pick<
    ProjectSummary,
    "title" | "category" | "coverPattern" | "coverHue"
  >;
  /** Alternate compositions of the same pattern, for galleries. */
  variant?: 0 | 1 | 2;
  /** Show the project title on the art. */
  showTitle?: boolean;
  /** Scale up on hover of the nearest `group` ancestor. */
  zoom?: boolean;
  /** Classes for the rounded frame around the art. */
  className?: string;
}

const W = 1600;
const H = 1000;

/**
 * Generated cover art, used until real project imagery exists. Each project
 * gets a pattern and a hue; everything else is the brand's ink and paper.
 * Covers are always dark, like photography, so they read the same in both
 * themes.
 */
export function ProjectCover({
  project,
  variant = 0,
  showTitle = true,
  zoom = false,
  className,
}: ProjectCoverProps) {
  const { coverPattern: pattern, coverHue: hue } = project;
  const bg = `hsl(${hue} 22% 9%)`;
  const tint = `hsl(${hue} 30% 16%)`;
  const accent = `hsl(${hue} 95% 60%)`;
  const line = "rgba(241,239,234,0.16)";
  const ink = "rgba(241,239,234,0.9)";
  const id = `${project.title.replace(/\W/g, "")}-${variant}`;

  return (
    <div className={cn("overflow-hidden rounded-md", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${project.title} — ${project.category}`}
        className={cn(
          "block h-auto w-full",
          zoom &&
            "transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]",
        )}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`g-${id}`} cx="70%" cy="30%" r="80%">
            <stop offset="0" stopColor={tint} />
            <stop offset="1" stopColor={bg} />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#g-${id})`} />

        {pattern === "orbit" ? (
          <g
            transform={`translate(${variant === 1 ? 500 : 1050} ${variant === 2 ? 620 : 500})`}
            fill="none"
          >
            {[1, 2, 3, 4, 5].map((ring) => (
              <ellipse
                key={ring}
                rx={ring * 95}
                ry={ring * 110}
                stroke={ring === 3 ? ink : line}
                strokeWidth={ring === 3 ? 40 : 2}
              />
            ))}
            <circle
              cx={285 * Math.SQRT1_2}
              cy={-330 * Math.SQRT1_2}
              r="34"
              fill={accent}
            />
            <circle cx={-380} cy={300} r="10" fill={ink} opacity="0.5" />
          </g>
        ) : null}

        {pattern === "grid" ? (
          <g>
            {Array.from({ length: 13 }).map((_, col) =>
              Array.from({ length: 8 }).map((__, row) => {
                const x = 150 + col * 110;
                const y = 130 + row * 110;
                const lit =
                  (col + row + variant) % 7 === 0 ||
                  (row === 3 + variant && col > 4);
                return (
                  <circle
                    key={`${col}-${row}`}
                    cx={x}
                    cy={y}
                    r={lit ? 14 : 5}
                    fill={lit ? ink : line}
                  />
                );
              }),
            )}
            <path
              d={`M 590 ${460 + variant * 110} H 1470`}
              stroke={accent}
              strokeWidth="6"
            />
            <circle cx="1470" cy={460 + variant * 110} r="28" fill={accent} />
          </g>
        ) : null}

        {pattern === "stack" ? (
          <g transform={`translate(${variant === 1 ? 300 : 620} 180)`}>
            {[0, 1, 2, 3].map((layer) => (
              <rect
                key={layer}
                x={layer * 70}
                y={layer * 90}
                width="720"
                height="420"
                rx="28"
                fill={layer === 3 ? tint : "none"}
                stroke={layer === 3 ? ink : line}
                strokeWidth={layer === 3 ? 4 : 2}
              />
            ))}
            <circle cx={210 + 720 - 60} cy={270 + 60} r="26" fill={accent} />
            <rect
              x="250"
              y="370"
              width="300"
              height="18"
              rx="9"
              fill={ink}
              opacity="0.8"
            />
            <rect x="250" y="410" width="200" height="18" rx="9" fill={line} />
          </g>
        ) : null}

        {pattern === "wave" ? (
          <g fill="none">
            {Array.from({ length: 14 }).map((_, i) => {
              const y = 220 + i * 48;
              const amp = 60 + ((i + variant) % 4) * 25;
              return (
                <path
                  key={i}
                  d={`M 0 ${y} C 400 ${y - amp}, 800 ${y + amp}, 1200 ${y} S 1600 ${y - amp / 2}, 1700 ${y}`}
                  stroke={i === 6 ? ink : line}
                  strokeWidth={i === 6 ? 6 : 2}
                />
              );
            })}
            <circle cx={1200} cy={220 + 6 * 48} r="30" fill={accent} />
          </g>
        ) : null}

        {showTitle ? (
          <g>
            <text
              x="80"
              y={H - 90}
              fill={ink}
              fontFamily="var(--font-geist), sans-serif"
              fontWeight="500"
              fontSize="120"
              letterSpacing="-6"
            >
              {project.title}
            </text>
            <text
              x="84"
              y="110"
              fill="rgba(241,239,234,0.55)"
              fontFamily="var(--font-geist-mono), monospace"
              fontSize="30"
              letterSpacing="1.5"
            >
              {project.category.toUpperCase()}
            </text>
          </g>
        ) : null}
      </svg>
    </div>
  );
}
