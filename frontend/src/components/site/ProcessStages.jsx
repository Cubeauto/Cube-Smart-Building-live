import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { PROCESS } from "../../lib/content";
import { Reveal } from "./Reveal";

const Stage = ({ s }) => (
  <AccordionItem value={s.n} className="border-b border-[#EDEDED]">
    <AccordionTrigger data-testid={`stage-trigger-${s.n}`} className="group py-7 hover:no-underline [&>svg]:hidden">
      <span className="flex items-center gap-6 text-left">
        <span className="font-display text-2xl font-extrabold text-[#9AA0A6] transition-colors duration-300 group-data-[state=open]:text-[#F26A1B]">{s.n}</span>
        <span className="font-display text-2xl font-bold tracking-tight text-[#111111] md:text-3xl">{s.t}</span>
        <span data-testid={`stage-where-${s.n}`} className={`hidden shrink-0 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] sm:inline ${s.where === "Factory" ? "bg-[#F26A1B] text-[#111111]" : "border border-[#DADADA] text-[#5F6368]"}`}>{s.where}</span>
      </span>
    </AccordionTrigger>
    <AccordionContent className="pb-8 pl-[3.75rem]">
      <ul data-testid={`stage-items-${s.n}`} className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {s.items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-base leading-snug text-[#5F6368]"><Check className="mt-1 h-4 w-4 shrink-0 text-[#F26A1B]" />{it}</li>
        ))}
      </ul>
    </AccordionContent>
  </AccordionItem>
);

export const ProcessStages = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="process" data-testid="process-section" className="border-t border-[#EDEDED] bg-[#FAFAF8] px-5 py-24 text-[#111111] sm:px-8 md:py-36 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <div>
          <Reveal className="text-center">
            <p className="mb-6 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-[#5F6368]"><span className="h-2 w-2 bg-[#F26A1B]" />The Process</p>
            <h2 className="font-display mb-8 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Eight stages. 95% in the factory.</h2>
            <p className="mx-auto mb-10 max-w-xl leading-relaxed text-[#5F6368] md:text-lg">We have moved construction off the building site. About 95% of the work on a Cube home is done in the factory and the last 5% on your block, with every trade, service and system coordinated as one build.</p>
          </Reveal>
          <div ref={ref} className="relative aspect-[21/9] overflow-hidden border border-[#EDEDED]">
            <motion.img style={{ y }} src={`${process.env.PUBLIC_URL || ""}/process-steel.jpg`} alt="Steel fabrication" className="h-[122%] w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111111]/75 to-transparent p-6">
              <span className="font-mono text-sm uppercase tracking-widest text-white">Design → Handover</span>
            </div>
          </div>
        </div>
        <Reveal delay={0.1} className="mt-8">
          <Accordion type="single" collapsible defaultValue="01" className="w-full" data-testid="process-accordion">
            {PROCESS.map((s) => <Stage key={s.n} s={s} />)}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
};
