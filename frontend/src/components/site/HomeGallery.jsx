import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, Eyebrow } from "./Reveal";

const NOTE = "Illustrative images. Final finishes are chosen with you.";

export const FacadeImage = ({ home }) => {
  const facades = home.facades ?? [["Standard", home.image]];
  const [i, setI] = useState(0);
  // Remembered so "Configure this home" can carry the chosen facade into the package builder.
  const pick = (idx) => { setI(idx); sessionStorage.setItem(`facade:${home.id}`, facades[idx][0]); };
  const [name, src] = facades[i];
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#EDEDED]">
        <AnimatePresence initial={false}>
          <motion.img key={src} src={src} alt={`${home.name} exterior, ${name} facade`} data-testid="detail-image"
            className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} />
        </AnimatePresence>
      </div>
      {facades.length > 1 && (
        <div className="mt-4 flex flex-wrap items-center gap-3" data-testid="detail-facade-options">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5F6368]">Facade</span>
          <div className="inline-flex flex-wrap rounded-full border border-[#EDEDED] bg-white p-1">
            {facades.map(([n], idx) => (
              <button key={n} type="button" data-testid={`detail-facade-${idx}`} aria-pressed={i === idx} onClick={() => pick(idx)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${i === idx ? "bg-[#F26A1B] text-[#111111]" : "text-[#5F6368] hover:text-[#111111]"}`}>{n}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const Interiors = ({ home }) => (
  <section data-testid="detail-interiors-section" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-24 text-[#111111] lg:py-32">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal>
        <Eyebrow light>Inside the {home.name}</Eyebrow>
        <h2 className="font-display mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">Light, timber and the bush outside.</h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-12">
        {home.interiors.map(([label, src], i) => (
          <Reveal key={label} delay={i * 0.08} className={["md:col-span-7", "md:col-span-5"][i] ?? "md:col-span-4"}>
            <figure data-testid={`detail-interior-${i}`} className="group">
              <div className={`aspect-[4/3] overflow-hidden rounded-[24px] bg-[#EDEDED] md:aspect-auto ${i < 2 ? "md:h-[440px]" : "md:h-[300px]"}`}>
                <img src={src} alt={`${home.name} ${label.toLowerCase()}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <figcaption className="font-display mt-3 text-lg font-bold">{label}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 font-mono text-xs text-[#5F6368]">{NOTE}</p>
    </div>
  </section>
);
