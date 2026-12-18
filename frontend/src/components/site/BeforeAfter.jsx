import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { photoUrl } from "../../lib/portfolio";

export const BeforeAfter = ({ before, after, title }) => {
  const [pos, setPos] = useState(50);
  return (
    <div data-testid="before-after" className="relative aspect-[4/3] select-none overflow-hidden rounded-[28px] bg-[#1A1A1A]">
      <img src={photoUrl(after)} alt={`${title} after`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <img src={photoUrl(before)} alt={`${title} before`} className="absolute inset-0 h-full w-full object-cover" draggable={false}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="absolute left-4 top-4 rounded-full bg-[#1A1A1A]/80 px-3 py-1 text-xs font-semibold text-white">Before</span>
      <span className="absolute right-4 top-4 rounded-full bg-[#F26A1B] px-3 py-1 text-xs font-semibold text-[#111111]">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111111] shadow-lg">
          <MoveHorizontal className="h-5 w-5" />
        </span>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Drag to compare before and after"
        data-testid="before-after-slider" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
};
