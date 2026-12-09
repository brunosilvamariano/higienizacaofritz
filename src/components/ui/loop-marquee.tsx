'use client';
import { useEffect, useRef, useState } from 'react';

export default function LoopMarquee({
  items,
  className,
  decorative = false,
}: {
  items: string[];
  className: string;
  decorative?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(3);
  useEffect(() => {
    const el = root.current;
    const unit = el?.querySelector<HTMLElement>('.loop-unit');
    if (!el || !unit) return;
    const measure = () => {
      const width = unit.getBoundingClientRect().width;
      if (width) {
        const count = Math.max(1, Math.ceil(el.clientWidth / width) + 1);
        setCopies(count);
        el.style.setProperty('--loop-duration', `${(width * count) / 32}s`);
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(unit);
    measure();
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className={`${className} loop-marquee`}
      ref={root}
      aria-hidden={decorative || undefined}
    >
      <div className="loop-track">
        {[0, 1].map((group) => (
          <div
            className="loop-group"
            key={group}
            aria-hidden={group === 1 || undefined}
          >
            {Array.from({ length: copies }, (_, copy) => `copy-${copy}`).map(
              (copy) => (
                <div
                  className="loop-unit"
                  key={copy}
                  aria-hidden={copy !== 'copy-0' || undefined}
                >
                  {items.map((item) => (
                    <span className="loop-item" key={item}>
                      <svg
                        className="loop-wave"
                        viewBox="0 0 32 12"
                        width="26"
                        height="12"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path
                          d="M1 6C5-1 11-1 16 6S27 13 31 6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                      {item}
                    </span>
                  ))}
                </div>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
