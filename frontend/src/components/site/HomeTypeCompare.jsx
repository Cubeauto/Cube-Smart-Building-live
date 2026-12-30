import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { landOnId, enquiryPath } from "../../lib/api";
import { Reveal, Eyebrow } from "./Reveal";

// Figures supplied by Cube. Indicative only and confirmed per project.
const LABELS = ["Indicative cost", "Build time", "Typical size", "Structure", "Best for", "Relocatable"];
const TYPES = [
  { id: "container", name: "Container Homes", rows: ["From $80k", "6–12 weeks", "15–60 m²", "Steel container shell", "Studios, cabins, off-grid & granny flats", "Yes"] },
  { id: "metal-frame", name: "Metal Frame Homes", rows: ["From $380k", "14–24 weeks", "180–320 m²", "Engineered steel frame", "Bespoke full-scale family homes", "No"] },
  { id: "modular", name: "Modular Homes", view: "homes", rows: ["From $650k", "12–24 weeks", "95–650 m²", "Factory steel modules", "Fast full homes with consistent quality", "Partial"] },
];

export const HomeTypeCompare = () => {
  const navigate = useNavigate();
  return (
    <section data-testid="home-type-compare" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-20 text-[#111111] lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow light>Compare</Eyebrow>
          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">Which home is <span className="text-[#F26A1B]">right for you?</span></h2>
          <p className="mt-5 text-[#5F6368] md:text-lg">A quick side-by-side on cost, build time and best use. All figures are indicative and confirmed per project.</p>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TYPES.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <div data-testid={`home-type-${t.id}`} className="flex h-full flex-col border border-[#EDEDED] bg-white">
                <div className="min-h-[9.5rem] border-b border-[#EDEDED] p-6">
                  <p className="font-display text-2xl font-extrabold text-[#F26A1B]">0{i + 1}</p>
                  <h3 className="font-display mt-1 text-2xl font-bold">{t.name}</h3>
                  {t.view && <button type="button" data-testid={`home-type-view-${t.id}`} onClick={() => landOnId(t.view)} className="mt-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] hover:text-[#F26A1B]">View <ArrowRight className="h-3.5 w-3.5" /></button>}
                </div>
                <dl className="flex-1 divide-y divide-[#EDEDED] px-6">
                  {LABELS.map((l, n) => (
                    <div key={l} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 py-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5F6368]">{l}</dt>
                      <dd className={n === 0 ? "font-display text-lg font-bold" : ""}>{t.rows[n]}</dd>
                    </div>
                  ))}
                </dl>
                <div className="p-6 pt-2">
                  <button type="button" data-testid={`home-type-enquire-${t.id}`} onClick={() => navigate(enquiryPath(t.name, "new"))} className="btn-primary w-full justify-center">Enquire about this <ArrowRight className="h-4 w-4" /></button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
