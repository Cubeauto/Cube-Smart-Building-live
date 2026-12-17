import Marquee from "react-fast-marquee";
import { MARQUEE } from "../../lib/content";

export const EditorialMarquee = () => (
  <section data-testid="editorial-marquee" className="border-y border-[#2B2620]/10 bg-[#E6DFD3] py-6 text-[#2B2620]">
    <Marquee speed={28} gradient={false} autoFill>
      {MARQUEE.map((w, i) => (
        <span key={w} className="mx-8 flex items-center gap-8 font-display text-3xl font-bold tracking-tight sm:text-5xl">
          <span className={i % 2 ? "italic font-light" : ""}>{w}</span>
          <span className="inline-block h-3 w-3 rotate-45 bg-[#B0602A]" />
        </span>
      ))}
    </Marquee>
  </section>
);
