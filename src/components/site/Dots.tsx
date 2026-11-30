/** Brand motif: the floating dots of the Respira symbol. */
export function Dots({ className = "" }: { className?: string }) {
  const dots = [
    [10, 30, 6, "primary"], [22, 14, 9, "accent"], [40, 22, 7, "primary"], [55, 40, 11, "primary"],
    [62, 62, 8, "primary"], [75, 80, 10, "accent"], [88, 66, 6, "primary"], [30, 70, 5, "primary"],
  ] as const;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {dots.map(([x, y, r, c], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r / 2}
          className={c === "accent" ? "fill-accent float-dot" : "fill-primary float-dot"}
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </svg>
  );
}
