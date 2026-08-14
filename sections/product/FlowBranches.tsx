// viewBox maps 1:1 to the band (no slice cropping); strands stop at the orb's edges, x=400/600
const LEFT = Array.from({ length: 16 }, (_, i) => {
  const t = i / 15;
  const y0 = 60 + t * 400;
  const c1x = 90 + Math.sin(i * 2.3) * 60;
  const c1y = y0 + Math.cos(i * 1.9) * 90;
  const c2x = 240 + Math.cos(i * 1.4) * 70;
  const c2y = 260 + Math.sin(i * 2.8) * 150;
  const c3x = 340 + Math.sin(i * 3.1) * 30;
  const c3y = 260 + Math.cos(i * 2.2) * 60;
  return `M-20 ${y0.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${c3x.toFixed(1)} ${c3y.toFixed(1)} S 380 ${(260 + (t - 0.5) * 40).toFixed(1)}, 400 ${(260 + (t - 0.5) * 18).toFixed(1)}`;
});

const RIGHT = Array.from({ length: 11 }, (_, i) => {
  const t = i / 10;
  const y1 = 40 + t * 440;
  return `M600 ${(260 + (t - 0.5) * 18).toFixed(1)} C 680 ${(260 + (t - 0.5) * 60).toFixed(1)}, 740 ${y1.toFixed(1)}, 1020 ${y1.toFixed(1)}`;
});

// Negative, or an infinite animation sits frozen until its delay elapses and the
// strands visibly kick in one by one. The stride is coprime with each count, so the
// phases cover the cycle evenly without adjacent strands marching in sequence.
const phase = (i: number, count: number, seconds: number) =>
  `${(-(((i * 7) % count) / count) * seconds).toFixed(3)}s`;

/**
 * `glow` is the copy revealed under the cursor: same geometry, brighter and quicker.
 * Both layers must share the path data exactly or the highlight would sit off its strand.
 */
export function FlowBranches({ glow = false }: { glow?: boolean }) {
  return (
    <svg
      viewBox="0 0 1000 520"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
      aria-hidden
    >
      <g fill="none" stroke="currentColor" className="text-muted">
        {LEFT.map((d, i) => (
          <path
            key={d}
            d={d}
            strokeWidth={glow ? 1.5 : 1.1}
            strokeDasharray="5 5"
            vectorEffect="non-scaling-stroke"
            opacity={(glow ? 0.75 : 0.38) + (i % 4) * 0.13}
            className={glow ? "animate-flow-fast" : "animate-flow"}
            style={{ animationDelay: phase(i, LEFT.length, glow ? 1.1 : 3.2) }}
          />
        ))}
      </g>

      <g fill="none" strokeLinecap="round">
        {RIGHT.map((d, i) => (
          <path
            key={d}
            d={d}
            stroke={i % 2 === 0 ? "var(--color-accent)" : "#FFFFFF"}
            strokeWidth={i % 2 === 0 ? 1 : 1.4}
            vectorEffect="non-scaling-stroke"
            opacity={glow ? 1 : i % 2 === 0 ? 0.28 : 0.7}
          />
        ))}
      </g>

      {/* A short bright segment running the length of each outbound strand */}
      <g fill="none" strokeLinecap="round" stroke="#FFFFFF">
        {RIGHT.map((d, i) => (
          <path
            key={d}
            d={d}
            strokeWidth={glow ? 2.6 : 1.8}
            strokeDasharray="70 490"
            vectorEffect="non-scaling-stroke"
            opacity={glow ? 0.95 : 0.4}
            className={glow ? "animate-run-fast" : "animate-run"}
            style={{ animationDelay: phase(i, RIGHT.length, glow ? 2.6 : 7) }}
          />
        ))}
      </g>
    </svg>
  );
}
