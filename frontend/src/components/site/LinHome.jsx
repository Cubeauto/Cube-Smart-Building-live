import { ArrowUpRight } from "lucide-react";
import { LIN_HOME } from "../../lib/smartHome";

export const LinHome = () => (
  <div data-testid="lin-home" className="rounded-[24px] bg-[#1A1A1A] p-7 text-white sm:p-10">
    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A1B]">Written up by ABB</p>
    <h3 className="font-display mt-3 text-2xl font-bold sm:text-3xl">{LIN_HOME.title}</h3>
    <p className="mt-3 max-w-3xl text-zinc-300">{LIN_HOME.text}</p>
    <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
      {LIN_HOME.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-semibold underline decoration-[#F26A1B] underline-offset-4">{label} <ArrowUpRight className="h-4 w-4 text-[#F26A1B]" /></a>)}
    </div>
  </div>
);
