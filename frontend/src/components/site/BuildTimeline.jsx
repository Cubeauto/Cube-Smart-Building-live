import { PROCESS } from "../../lib/content";
import { Reveal, Eyebrow } from "./Reveal";

// [start week, length in weeks] per stage, as supplied by Cube. Trades overlap, so stages 6 to 8 start before the previous one ends.
const WEEKS = [[0, 6], [6, 3], [9, 2], [11, 3], [14, 2], [16, 4], [19, 3], [21, 4]];
const TOTAL = Math.max(...WEEKS.map(([s, l]) => s + l));
const TICKS = [0, 1, 2, 3].map((i) => Math.round((TOTAL * i) / 3));

export const BuildTimeline = () => (
  <section data-testid="build-timeline" className="grain relative bg-[#1A1A1A] py-20 text-white lg:py-28">
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow>Construction program</Eyebrow>
        <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">An indicative <span className="text-[#F26A1B]">build timeline.</span></h2>
        <p className="mt-5 text-zinc-300 md:text-lg">The program overlaps trades wherever possible to compress the build. Actual durations vary with size, design, approvals, site conditions and selections.</p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-12 border border-white/10 bg-[#242424] p-5 sm:p-8 lg:p-10">
          <div className="mb-4 hidden md:grid md:grid-cols-[minmax(0,22rem)_1fr] md:gap-8" aria-hidden="true">
            <span />
            <div className="flex justify-between font-mono text-xs text-zinc-500">{TICKS.map((t) => <span key={t}>{t}w</span>)}</div>
          </div>
          <ol className="space-y-5" data-testid="build-timeline-rows">
            {PROCESS.map((s, i) => {
              const [start, len] = WEEKS[i];
              return (
                <li key={s.n} data-testid={`build-timeline-${s.n}`} className="md:grid md:grid-cols-[minmax(0,22rem)_1fr] md:items-center md:gap-8">
                  <p className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-extrabold text-zinc-500">{s.n}</span>
                    <span className="font-display text-lg font-bold">{s.t}</span>
                    <span className="ml-auto shrink-0 font-mono text-xs font-semibold text-[#F26A1B] md:ml-2">{len} wks</span>
                  </p>
                  <div className="relative mt-2 h-2.5 rounded-full bg-white/10 md:mt-0">
                    <span className="absolute inset-y-0 rounded-full bg-[#F26A1B]" style={{ left: `${(start / TOTAL) * 100}%`, width: `${(len / TOTAL) * 100}%` }} />
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">Total construction &amp; handover</p>
              <p className="mt-2 text-xs text-zinc-500">*Indicative only. Confirmed on a per-project basis.</p>
            </div>
            <p data-testid="build-timeline-total" className="font-display text-4xl font-extrabold sm:text-5xl">~{TOTAL} weeks<span className="text-[#F26A1B]">*</span></p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
