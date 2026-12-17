import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BedDouble, Bath, Ruler, Boxes, ArrowUpRight } from "lucide-react";
import { HOMES } from "../../lib/content";
import { Reveal, Eyebrow } from "./Reveal";

const TABS = [["all", "All homes"], ["single", "Single storey"], ["double", "Double storey"]];

const HomeCard = ({ home, onConfigure, i }) => (
  <Reveal delay={(i % 2) * 0.1}>
    <article data-testid={`home-card-${home.id}`} className="group">
      <Link to={`/homes/${home.id}`} data-testid={`home-details-${home.id}`} aria-label={`View ${home.name} details`} className="block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-slate-200 [clip-path:polygon(0_0,100%_0,100%_88%,90%_100%,0_100%)]">
        <img src={home.image} alt={`${home.name} modular home`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-900">
          {home.storeys === "single" ? "Single storey" : "Double storey"}
        </span>
        <span className="absolute bottom-5 left-5 rounded-full bg-[#0A1F3D]/85 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur transition-colors group-hover:bg-cyan-500 group-hover:text-[#0A1F3D]">View plan & details</span>
      </div>
      </Link>
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-700">{home.series} series</p>
          <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"><Link to={`/homes/${home.id}`} className="hover:text-cyan-700">{home.name}</Link></h3>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{home.tagline}</p>
        </div>
        <button data-testid={`home-configure-${home.id}`} onClick={() => onConfigure(home.id)} aria-label={`Configure ${home.name}`}
          className="shrink-0 rounded-full border border-slate-900 p-3 text-slate-900 transition-[background-color,color,transform] duration-300 hover:-rotate-45 hover:bg-slate-900 hover:text-white">
          <ArrowUpRight className="h-5 w-5" />
        </button>
      </div>
      <dl className="mt-5 grid grid-cols-4 border-t border-slate-900/10 pt-4 font-mono text-xs text-slate-700">
        {[[Ruler, home.area], [BedDouble, `${home.beds} bed`], [Bath, `${home.baths} bath`], [Boxes, `${home.modules} mod`]].map(([Icon, v]) => (
          <div key={v} className="flex items-center gap-1.5"><Icon className="h-3.5 w-3.5 text-slate-500" />{v}</div>
        ))}
      </dl>
    </article>
  </Reveal>
);

export const Homes = ({ onConfigure }) => {
  const [tab, setTab] = useState("all");
  const list = HOMES.filter((h) => tab === "all" || h.storeys === tab);
  return (
    <section id="homes" data-testid="homes-section" className="bg-[#F6F4EF] py-24 text-slate-900 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow light>01 — The homes</Eyebrow>
            <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl lg:text-6xl">Single or double storey.<br /><span className="font-light italic">Smart from day one.</span></h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-base leading-relaxed text-slate-600 md:text-lg">Steel-framed modules finished in the factory, then delivered and joined on your site. Choose your layout and finishes — we wire in the smart systems before it ever leaves the floor.</p>
            <div className="mt-8 inline-flex rounded-full border border-slate-900/15 bg-white p-1">
              {TABS.map(([id, label]) => (
                <button key={id} data-testid={`filter-tab-${id}`} onClick={() => setTab(id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${tab === id ? "text-white" : "text-slate-700 hover:text-slate-900"}`}>
                  {tab === id && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-slate-900" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {list.map((h, i) => <HomeCard key={h.id} home={h} i={i} onConfigure={onConfigure} />)}
        </div>
        <p className="mt-14 font-mono text-xs text-slate-500">Sample designs shown. Sizes, layouts and finishes are customised for every project.</p>
      </div>
    </section>
  );
};
