export default function LineChart({ data }) {
  if (data.length === 0) return null;
  const W = 500;
  const H = 180;
  const pad = 40;
  const weights = data.map((d) => d.weight);
  const minY = Math.min(...weights);
  const maxY = Math.max(...weights);
  const rangeY = maxY - minY || 1;

  const px = (i) => pad + (i / (data.length - 1 || 1)) * (W - pad * 2);
  const py = (v) => H - pad - ((v - minY) / rangeY) * (H - pad * 2);

  const points = data.map((d, i) => `${px(i)},${py(d.weight)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <polyline fill="none" stroke="#a855f7" strokeWidth="2.5" points={points} />
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={px(i)} cy={py(d.weight)} r="4" fill="#a855f7" />
          <text x={px(i)} y={H - 8} textAnchor="middle" fontSize="10" fill="#6b7280">
            {d.date}
          </text>
        </g>
      ))}
      <text x={8} y={pad} fontSize="10" fill="#6b7280">
        {maxY}kg
      </text>
      <text x={8} y={H - pad} fontSize="10" fill="#6b7280">
        {minY}kg
      </text>
    </svg>
  );
}
