import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { GridBackground } from './GridBackground';
import { RevealLayer } from './RevealLayer';
import { BG_IMAGE_1 } from '../constants';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const patternRef = useRef<SVGPatternElement | null>(null);

  // Raw mouse position (updated synchronously on every mousemove).
  const mouseRef = useRef({ x: 0, y: 0 });
  // Eased mouse position (followed by `mouse` with factor 0.1 per frame).
  const smoothRef = useRef({ x: 0, y: 0 });
  // Eased grid offset (followed by normalized smooth coords * 16 with factor 0.06).
  const gridOffsetRef = useRef({ x: 0, y: 0 });

  // Smoothed cursor position re-rendered per frame so RevealLayer can redraw.
  const [cursorPos, setCursorPos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      // Ease smooth toward raw mouse with factor 0.1.
      smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * 0.1;
      smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * 0.1;

      // Compute normalized offset based on the hero section bounds.
      const section = sectionRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const cx = (smoothRef.current.x - rect.left) / rect.width - 0.5;
          const cy = (smoothRef.current.y - rect.top) / rect.height - 0.5;

          // Ease grid offset toward cx * 16 / cy * 16 with factor 0.06.
          gridOffsetRef.current.x += (cx * 16 - gridOffsetRef.current.x) * 0.06;
          gridOffsetRef.current.y += (cy * 16 - gridOffsetRef.current.y) * 0.06;

          const pattern = patternRef.current;
          if (pattern) {
            pattern.setAttribute('x', gridOffsetRef.current.x.toString());
            pattern.setAttribute('y', gridOffsetRef.current.y.toString());
          }
        }
      }

      setCursorPos({ x: smoothRef.current.x, y: smoothRef.current.y });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      <GridBackground ref={patternRef} />

      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10"
        style={{ backgroundImage: `url('${BG_IMAGE_1}')` }}
        aria-hidden="true"
      />

      <RevealLayer cursorPos={cursorPos} />

      <div className="absolute bottom-12 sm:bottom-12 md:bottom-56 left-5 sm:left-8 md:left-12 max-w-[260px] sm:max-w-xs z-50">
        <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gray-600 uppercase mb-2 sm:mb-3">
          PureFlow One
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
          Clean Air, Clear<br />Mind. Anywhere.
        </h1>
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            className="bg-gray-900 text-white text-xs sm:text-sm font-medium px-4 sm:px-6 py-2 sm:py-2.5 rounded-full hover:bg-gray-700 transition-colors"
          >
            Discover
          </button>
          <button
            type="button"
            className="flex items-center gap-2 text-gray-700 text-xs sm:text-sm font-medium hover:text-gray-900 transition-colors"
          >
            <Play size={12} className="fill-gray-700" />
            View Specs
          </button>
        </div>
      </div>
    </section>
  );
}
