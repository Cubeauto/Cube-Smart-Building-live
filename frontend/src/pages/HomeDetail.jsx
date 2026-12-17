import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BedDouble, Bath, Ruler, Boxes, Cpu, ShieldCheck, Wifi, Sun, Zap, Phone, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { downloadBrochure, roomSize, unitArea } from "../lib/brochure";
import { HOMES, CONTACT } from "../lib/content";
import { DETAILS } from "../lib/homeDetails";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { FloorPlan } from "../components/site/FloorPlan";
import { Reveal, Eyebrow } from "../components/site/Reveal";

const ICONS = { abb: Cpu, security: ShieldCheck, networking: Wifi, energy: Sun, ev: Zap };
const ease = [0.22, 1, 0.36, 1];

const BrochureButton = ({ home, testid, className = "btn-ghost" }) => {
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    try { await downloadBrochure(home); } catch { toast.error("Could not create the brochure. Please try again."); } finally { setBusy(false); }
  };
  return (
    <button data-testid={testid} onClick={go} disabled={busy} className={`${className} disabled:opacity-60`}>
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} Download brochure (PDF)
    </button>
  );
};

const DetailHero = ({ home }) => (
  <section className="grain relative overflow-hidden bg-[#FAF7F2] pb-20 pt-32 text-[#2B2620] lg:pt-40">
    <div className="blueprint absolute inset-0 opacity-60" />
    <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Link to="/#homes" data-testid="detail-back-link" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#5C554C] hover:text-[#2B2620]"><ArrowLeft className="h-4 w-4" /> All homes</Link>
      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#9A5220]">{home.series} series · {home.storeys === "single" ? "Single storey" : "Double storey"}</p>
          <h1 data-testid="detail-title" className="font-display mt-5 overflow-hidden text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease }}>{home.name}</motion.span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-[#5C554C] md:text-lg">{home.summary}</p>
          <dl className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#2B2620]/10 bg-[#2B2620]/10 sm:grid-cols-4">
            {[[Ruler, home.area, "Area"], [BedDouble, home.beds, "Bedrooms"], [Bath, home.baths, "Bathrooms"], [Boxes, home.modules, "Modules"]].map(([Icon, v, l]) => (
              <div key={l} className="bg-[#FAF7F2] p-4">
                <Icon className="h-4 w-4 text-[#B0602A]" />
                <dd className="font-display mt-2 text-2xl font-bold">{v}</dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E665C]">{l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-8"><BrochureButton home={home} testid="detail-brochure-button" /></div>
        </div>
        <motion.div className="lg:col-span-6" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.3, delay: 0.2, ease }}>
          <img src={home.image} alt={`${home.name} exterior`} className="aspect-[4/3] w-full rounded-[28px] object-cover" data-testid="detail-image" />
        </motion.div>
      </div>
    </div>
  </section>
);

const PlanSection = ({ home }) => {
  const [lvl, setLvl] = useState(0);
  const level = home.levels[lvl] ?? home.levels[0];
  return (
    <section data-testid="detail-floorplan-section" className="bg-[#F1EBE1] py-24 text-[#2B2620] lg:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="min-w-0 lg:col-span-8">
          <Eyebrow light>Floor plan</Eyebrow>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{level.name}</h2>
            {home.levels.length > 1 && (
              <div className="inline-flex rounded-full border border-[#2B2620]/15 bg-white p-1">
                {home.levels.map((l, i) => (
                  <button key={l.name} data-testid={`detail-level-${i}`} onClick={() => setLvl(i)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${lvl === i ? "bg-[#B0602A] text-[#2B2620]" : "text-[#4A443C]"}`}>{l.name}</button>
                ))}
              </div>
            )}
          </div>
          <div className="mt-8 overflow-x-auto rounded-[24px] border border-[#2B2620]/10 bg-white p-4 sm:p-8" data-testid="detail-floorplan-frame">
            <FloorPlan key={lvl} grid={home.grid} rooms={level.rooms} unit={unitArea(home)} testid="detail-floorplan-svg" />
          </div>
          <p className="mt-4 font-mono text-xs text-[#6E665C]">Indicative layout and approximate room sizes only. Final plans are drawn for your site and needs.<span className="sm:hidden"> Swipe to see the full plan.</span></p>
        </div>
        <div className="lg:col-span-4 lg:pt-24">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#6E665C]">Room list</h3>
          {home.levels.map((l) => (
            <div key={l.name} className="mt-6" data-testid={`detail-rooms-${l.name.toLowerCase().replace(/\s+/g, "-")}`}>
              {home.levels.length > 1 && <p className="font-display text-lg font-bold">{l.name}</p>}
              <ul className="mt-2 divide-y divide-[#2B2620]/10 border-y border-[#2B2620]/10">
                {l.rooms.filter((r) => r[0] !== "Stairs").map(([name, , , w, h]) => <li key={name} className="flex justify-between py-3 text-[#4A443C]"><span>{name}</span><span className="font-mono text-sm text-[#6E665C]">~{roomSize(home, w, h)} m²</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SmartSection = ({ home }) => (
  <section data-testid="detail-smart-section" className="grain relative bg-[#FAF7F2] py-24 text-[#2B2620] lg:py-32">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal>
        <Eyebrow>Smart systems for this home</Eyebrow>
        <h2 className="font-display mt-6 max-w-3xl text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">Pre-wired in the factory. <span className="text-stroke">Ready on move-in day.</span></h2>
      </Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {home.smart.map(([id, title, text], i) => {
          const Icon = ICONS[id];
          return (
            <Reveal key={title} delay={i * 0.06}>
              <div data-testid={`detail-smart-${id}`} className="bento-card h-full rounded-[24px] border border-[#2B2620]/10 bg-white p-7">
                <Icon className="h-6 w-6 text-[#9A5220]" />
                <h3 className="font-display mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-[#5C554C]">{text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-8 font-mono text-xs text-[#6E665C]">Every system can be upgraded or removed in the package builder.</p>
    </div>
  </section>
);

const NextSteps = ({ home }) => {
  const navigate = useNavigate();
  const others = HOMES.filter((h) => h.id !== home.id);
  return (
    <section className="bg-white py-24 text-[#2B2620]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 rounded-[28px] bg-[#F1EBE1] p-8 text-[#2B2620] sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Make the {home.name} yours.</h2>
            <p className="mt-2 text-[#5C554C]">Choose your smart packages and get a written quote.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button data-testid="detail-configure-button" onClick={() => navigate(`/?home=${home.id}#builder`)} className="btn-primary">Configure this home <ArrowRight className="h-4 w-4" /></button>
            <BrochureButton home={home} testid="detail-brochure-button-bottom" />
            <a href={CONTACT.phoneHref} className="btn-ghost" data-testid="detail-call-link"><Phone className="h-4 w-4" /> {CONTACT.phone}</a>
          </div>
        </div>
        <h3 className="font-display mt-20 text-2xl font-bold">Other homes</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {others.map((h) => (
            <Link key={h.id} to={`/homes/${h.id}`} data-testid={`detail-other-${h.id}`} className="group">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl"><img src={h.image} alt={h.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <p className="font-display mt-3 text-lg font-bold">{h.name}</p>
              <p className="text-sm text-[#5C554C]">{h.storeys === "single" ? "Single" : "Double"} storey · {h.area}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function HomeDetailPage() {
  const { id } = useParams();
  const base = HOMES.find((h) => h.id === id);
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, [id]);
  if (!base || !DETAILS[id]) return <Navigate to="/" replace />;
  const home = { ...base, ...DETAILS[id] };
  return (
    <main data-testid="home-detail-page" className="bg-[#FAF7F2]">
      <SmoothScroll />
      <Nav />
      <DetailHero home={home} />
      <PlanSection key={`plan-${id}`} home={home} />
      <SmartSection home={home} />
      <NextSteps home={home} />
      <Footer />
    </main>
  );
}
