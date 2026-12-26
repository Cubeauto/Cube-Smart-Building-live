import { Check, Minus } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

// Build times are the figures supplied by Cube (12 months typical, 5 months modular). No costs or savings are claimed.
const ROWS = [
  ["Build time, start to finish", "Typically around 12 months", "Around 5 months"],
  ["Where the work happens", "Almost all of it on your block", "About 95% in our factory, 5% on your block"],
  ["Weather", "Frame and materials are exposed while the home is built", "Built indoors, under cover"],
  ["Trades", "Each trade travels to site and works in sequence", "Trades work side by side on the factory floor"],
  ["Smart systems", "Usually added near the end of the build", "Fitted and tested as part of the factory build"],
  ["Checks", "Inspected on site at each stage", "Checked in the factory before the home leaves, then again on site"],
  ["Activity on your block", "Trades, deliveries and noise for the whole build", "Site preparation, then placing, joining and connecting the modules"],
];

export const BuildCompare = () => (
  <section data-testid="build-compare" className="border-t border-[#EDEDED] bg-white py-20 text-[#111111] lg:py-28">
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow light>Factory versus site</Eyebrow>
        <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">Same home. <span className="text-[#F26A1B]">A different way to build it.</span></h2>
        <p className="mt-5 text-[#5F6368] md:text-lg">How a traditional site build compares with Cube's 95% factory method.</p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-0" data-testid="build-compare-table">
          <div data-testid="build-compare-traditional" className="border border-[#EDEDED] bg-[#FAFAF8] p-6 sm:p-8 md:border-r-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5F6368]">Traditional site build</p>
            <p className="font-display mt-2 text-2xl font-bold">Built on your block</p>
            <ul className="mt-6 divide-y divide-[#EDEDED]">
              {ROWS.map(([label, old]) => (
                <li key={label} className="flex gap-3 py-4 md:min-h-[6.5rem]">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-[#9AA0A6]" />
                  <span><span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5F6368]">{label}</span><span className="mt-1 block text-[#3C4043]">{old}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div data-testid="build-compare-cube" className="border-2 border-[#F26A1B] bg-[#1A1A1A] p-6 text-white sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F26A1B]">Cube method</p>
            <p className="font-display mt-2 text-2xl font-bold">95% factory, 5% on site</p>
            <ul className="mt-6 divide-y divide-white/10">
              {ROWS.map(([label, , cube]) => (
                <li key={label} className="flex gap-3 py-4 md:min-h-[6.5rem]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#F26A1B]" />
                  <span><span className="block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">{label}</span><span className="mt-1 block text-zinc-100">{cube}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
      <p className="mt-6 text-center text-sm text-[#5F6368]">A general comparison of the two methods. Build times are typical and vary with design, approvals and site, so ask us how it would work for your block.</p>
    </div>
  </section>
);
