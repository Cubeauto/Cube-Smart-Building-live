import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS, IMG } from "../../lib/content";
import { Reveal, Eyebrow } from "./Reveal";

export const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const line = useTransform(scrollYProgress, [0.15, 0.7], ["0%", "100%"]);

  return (
    <section ref={ref} id="process" data-testid="process-section" className="bg-white py-24 text-[#2B2620] lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow light>03 — How it's built</Eyebrow>
              <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">Factory precision.<br /><span className="font-light italic">Weeks, not years.</span></h2>
              <p className="mt-6 text-base text-[#5C554C] md:text-lg">Most of the work happens indoors, away from weather delays, while your site is being prepared.</p>
            </Reveal>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[24px]">
              <motion.img style={{ y: imgY, scale: 1.18 }} src={IMG.crane} alt="Aerial view of a home being assembled on site" loading="lazy" className="h-full w-full object-cover sepia-[.25]" />
              <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">On-site assembly</div>
            </div>
          </div>
        </div>
        <ol className="relative lg:col-span-7">
          <div className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-[#2B2620]/10 sm:left-[27px]">
            <motion.div style={{ height: line }} className="w-px bg-[#B0602A]" />
          </div>
          {PROCESS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.05}>
              <li data-testid={`process-step-${p.n}`} className="relative grid grid-cols-[40px_1fr] gap-6 pb-14 sm:grid-cols-[56px_1fr] sm:gap-10">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#2B2620] bg-white font-mono text-xs sm:h-14 sm:w-14 sm:text-sm">{p.n}</span>
                <div className="pt-1 sm:pt-3">
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{p.title}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#5C554C] sm:text-base">{p.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};
