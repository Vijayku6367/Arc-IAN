import { forwardRef } from 'react';
import { GRID_CELL } from '../constants';

/**
 * Inline SVG grid. The `<pattern>` element receives its `x`/`y` from the parent
 * via the forwarded ref so the hero can mutate the offset every animation frame
 * without re-rendering React.
 */
export const GridBackground = forwardRef<SVGPatternElement>(function GridBackground(_props, ref) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.1 }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="grid"
          ref={ref}
          x={0}
          y={0}
          width={GRID_CELL}
          height={GRID_CELL}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${GRID_CELL} 0 L 0 0 0 ${GRID_CELL}`}
            fill="none"
            stroke="#64748b"
            strokeWidth="0.6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
});
