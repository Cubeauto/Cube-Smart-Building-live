const FILL = { living: "#EEF7C2", bed: "#FFFFFF", wet: "#E4E4E7", service: "#F4F4F5" };

export const FloorPlan = ({ grid, rooms, unit, testid }) => {
  const [gw, gh] = grid;
  const u = 40;
  return (
    <svg data-testid={testid} viewBox={`-6 -6 ${gw * u + 12} ${gh * u + 12}`} className="h-auto w-full min-w-[560px]" role="img" aria-label="Indicative floor plan">
      <rect x="-4" y="-4" width={gw * u + 8} height={gh * u + 8} fill="none" stroke="#0A0A0C" strokeWidth="6" />
      {rooms.map(([name, x, y, w, h, type]) => (
        <g key={`${name}-${x}-${y}`}>
          <rect x={x * u} y={y * u} width={w * u} height={h * u} fill={FILL[type]} stroke="#0A0A0C" strokeWidth="2" />
          {name === "Stairs" && Array.from({ length: w * 2 }, (_, i) => (
            <line key={i} x1={x * u + i * 20 + 10} y1={y * u + 6} x2={x * u + i * 20 + 10} y2={(y + h) * u - 6} stroke="#A1A1AA" strokeWidth="1.5" />
          ))}
          <text x={(x + w / 2) * u} y={(y + h / 2) * u - (name === "Stairs" ? 0 : 8)} textAnchor="middle" dominantBaseline="middle"
            fontFamily="JetBrains Mono, monospace" fontSize={w < 3 ? 10 : 13} fill="#0A0A0C" stroke={FILL[type]} strokeWidth="5" paintOrder="stroke" className="uppercase">
            {name}
          </text>
          {name !== "Stairs" && unit && (
            <text x={(x + w / 2) * u} y={(y + h / 2) * u + 10} textAnchor="middle" dominantBaseline="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#52525B">
              ~{Math.round(w * h * unit)} m²
            </text>
          )}
        </g>
      ))}
    </svg>
  );
};
