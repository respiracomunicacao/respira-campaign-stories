import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial scroll-driven text highlight / selection sweep.
 *
 * - Sweeps continuously at constant character-weighted velocity across the
 *   entire quote with zero gaps between words.
 * - Uses requestAnimationFrame lerp smoothing so stepped mouse-wheel scrolling
 *   still feels fluid and silky.
 * - Preserves > 13:1 contrast once highlighted and respects prefers-reduced-motion.
 */
export function ScrollHighlightQuote({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLQuoteElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let target = 0;
    let current = 0;
    let raf = 0;

    const computeTarget = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.86;
      const end = vh * 0.30;
      const raw = (start - rect.top) / Math.max(1, start - end);
      target = Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.001) {
        current = target;
        setProgress(current);
        raf = 0;
        return;
      }
      current += diff * 0.16;
      setProgress(current);
      raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      computeTarget();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // Initialize immediately without initial jump lag
    computeTarget();
    current = target;
    setProgress(current);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const fullText = `“${text}”`;
  const rawWords = fullText.split(" ");
  const segments = rawWords.map((w, i) => (i < rawWords.length - 1 ? `${w} ` : w));
  const totalChars = segments.reduce((acc, s) => acc + s.length, 0);

  let cursor = 0;
  const items = segments.map((seg, idx) => {
    const start = cursor / totalChars;
    cursor += seg.length;
    const end = cursor / totalChars;
    const fill = Math.max(0, Math.min(1, (progress - start) / Math.max(0.0001, end - start)));
    return { seg, idx, fill };
  });

  const activeIdx =
    progress > 0.01 && progress < 0.99
      ? items.findIndex((item) => item.fill > 0 && item.fill < 1)
      : -1;

  return (
    <blockquote
      ref={ref}
      className={cn(
        "text-3xl font-bold leading-[1.38] tracking-[-0.02em] text-ink md:text-5xl md:leading-[1.3]",
        className,
      )}
    >
      {items.map(({ seg, idx, fill }) => {
        const isFirst = idx === 0;
        const isLast = idx === items.length - 1;
        const bgPct = (fill * 100).toFixed(2);
        const isActive = idx === activeIdx;

        return (
          <span
            key={idx}
            className={cn(
              "quote-sweep-seg",
              isFirst && "quote-sweep-seg--first",
              isLast && "quote-sweep-seg--last",
              isActive && "quote-sweep-seg--active",
            )}
            style={{
              backgroundSize: `${bgPct}% 88%`,
            }}
          >
            {seg}
          </span>
        );
      })}
    </blockquote>
  );
}
