import { useId } from "react";

/**
 * Листок із блокнота, як на картках «Для кого я працюю», але тягнеться під будь-який розмір:
 * клітинка й дірочки зліва не спотворюються. Кольори — тільки токени.
 * white і black у масці — не кольори дизайну, а «показати» й «вирізати».
 */
export function NotebookSheet() {
  const id = useId();
  const grid = `${id}-grid`;
  const holes = `${id}-holes`;
  const mask = `${id}-mask`;

  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="100%"
      className="absolute inset-0 overflow-visible drop-shadow-lg drop-shadow-ink/20"
    >
      <defs>
        <pattern id={grid} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0V24H0" fill="none" className="stroke-line-subtle" />
        </pattern>
        <pattern id={holes} width="100%" height="34" patternUnits="userSpaceOnUse">
          <rect x="-8" y="20" width="22" height="14" rx="7" fill="black" />
        </pattern>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <rect width="100%" height="100%" fill="white" />
          <rect width="16" height="100%" fill={`url(#${holes})`} />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <rect width="100%" height="100%" className="fill-canvas" />
        <rect width="100%" height="100%" fill={`url(#${grid})`} />
        <rect width="100%" height="100%" fill="none" className="stroke-line-subtle" strokeWidth="2" />
      </g>
    </svg>
  );
}
