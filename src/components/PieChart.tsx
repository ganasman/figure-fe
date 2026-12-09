export interface Slice { label: string; value: number; color: string }

function polar(cx: number, cy: number, r: number, a: number) {
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

export function PieChart({ data, donut = false }: { data: Slice[]; donut?: boolean }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  let angle = -Math.PI / 2;
  const R = 80, C = 100;

  const paths = data.map((d) => {
    const sweep = (d.value / total) * Math.PI * 2;
    const [x1, y1] = polar(C, C, R, angle);
    const [x2, y2] = polar(C, C, R, angle + sweep);
    const mid = angle + sweep / 2;
    angle += sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const full = d.value / total > 0.999;
    const path = full
      ? `M ${C - R} ${C} a ${R} ${R} 0 1 0 ${R * 2} 0 a ${R} ${R} 0 1 0 ${-R * 2} 0`
      : `M ${C} ${C} L ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} Z`;
    return { ...d, path, pct: (d.value / total) * 100, mid };
  });

  return (
    <div>
      <svg viewBox="0 0 200 200" role="img" aria-label="Chart" className="mx-auto h-56 w-56">
        {paths.map((p) => <path key={p.label} d={p.path} fill={p.color} stroke="#d9d4fa" strokeWidth="1.5" />)}
        {donut && <circle cx={C} cy={C} r={R * 0.5} fill="#d9d4fa" />}
      </svg>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-brand-dark">
        {paths.map((p) => (
          <li key={p.label} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm" style={{ background: p.color }} />
            {p.label} {p.pct.toFixed(1)}%
          </li>
        ))}
      </ul>
    </div>
  );
}
