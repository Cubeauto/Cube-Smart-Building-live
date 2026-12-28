import { toMm } from "../../lib/roomDims";

const FILL = { living: "#FDE6D4", bed: "#FFFFFF", wet: "#EDEDED", service: "#F5F5F2" };
const MONO = "JetBrains Mono, monospace";

const u = 27;

const RoomSize = ({ cx, cy, w, h, cell }) => {
  const [l, b] = [toMm(w, cell), toMm(h, cell)];
  const props = { textAnchor: "middle", dominantBaseline: "middle", fontFamily: MONO, fontSize: 11, fill: "#5F6368" };
  return w < 6
    ? <><text x={cx} y={cy + 10} {...props}>{l} ×</text><text x={cx} y={cy + 24} {...props}>{b} mm</text></>
    : <text x={cx} y={cy + 10} {...props}>{l} × {b} mm</text>;
};

export const FloorPlan = ({ grid, rooms, cell, testid }) => {
  const [gw, gh] = grid;
  const pad = cell ? 34 : 6;
  const dim = { textAnchor: "middle", dominantBaseline: "middle", fontFamily: MONO, fontSize: 13, fontWeight: 700, fill: "#111111" };
  return (
    <svg data-testid={testid} viewBox={`${-pad} ${-pad} ${gw * u + pad + 6} ${gh * u + pad + 6}`} className="h-auto w-full min-w-[560px]" role="img" aria-label="Indicative floor plan">
      {cell && (
        <g data-testid="floorplan-overall">
          <text x={(gw * u) / 2} y={-20} {...dim}>Length {toMm(gw, cell)} mm</text>
          <text x={-20} y={(gh * u) / 2} transform={`rotate(-90 -20 ${(gh * u) / 2})`} {...dim}>Width {toMm(gh, cell)} mm</text>
        </g>
      )}
      <rect x="-4" y="-4" width={gw * u + 8} height={gh * u + 8} fill="none" stroke="#111111" strokeWidth="6" />
      {rooms.map(([name, x, y, w, h, type]) => (
        <g key={`${name}-${x}-${y}`}>
          <rect x={x * u} y={y * u} width={w * u} height={h * u} fill={FILL[type]} stroke="#111111" strokeWidth="2" />
          {name === "Stairs" && Array.from({ length: Math.floor((w * u) / 20) }, (_, i) => (
            <line key={i} x1={x * u + i * 20 + 10} y1={y * u + 6} x2={x * u + i * 20 + 10} y2={(y + h) * u - 6} stroke="#A1A1AA" strokeWidth="1.5" />
          ))}
          <text x={(x + w / 2) * u} y={(y + h / 2) * u - (name === "Stairs" ? 0 : 8)} textAnchor="middle" dominantBaseline="middle"
            fontFamily={MONO} fontSize={w < 5 ? 10 : 13} fill="#111111" stroke={FILL[type]} strokeWidth="5" paintOrder="stroke" className="uppercase">
            {name}
          </text>
          {name !== "Stairs" && cell && <RoomSize cx={(x + w / 2) * u} cy={(y + h / 2) * u} w={w} h={h} cell={cell} />}
        </g>
      ))}
    </svg>
  );
};
