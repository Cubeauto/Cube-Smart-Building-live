import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, X } from "lucide-react";
import { PROJECTS, CATEGORIES } from "../lib/portfolio";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { useGoTo } from "../lib/api";

const ease = [0.22, 1, 0.36, 1];

const Header = () => (
  <section className="relative overflow-hidden bg-[#FAFAF8] pb-14 pt-36 text-[#111111] lg:pt-44">
    <div className="blueprint absolute inset-0 opacity-60" />
    <div className="relative mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-12">
      <div className="lg:col-span-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A1B]">Portfolio</p>
        <h1 data-testid="portfolio-title" className="font-display mt-5 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-7xl">
          Real Cube projects,<br /><span className="text-[#F26A1B]">installed and running.</span>
        </h1>
      </div>
      <p className="text-base text-[#5F6368] md:text-lg lg:col-span-4">
        Smart homes, lighting, security, access control, EV charging, energy and building management, from homes to a hospital.
      </p>
    </div>
  </section>
);

const Featured = ({ p, onOpen }) => (
  <button data-testid="portfolio-featured" onClick={() => onOpen(p)} className="group grid w-full overflow-hidden rounded-[28px] bg-[#1A1A1A] text-left text-white lg:grid-cols-12">
    <div className="aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-auto lg:h-[460px]">
      <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
    <div className="flex flex-col justify-end p-7 sm:p-10 lg:col-span-5">
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A1B]">Featured · {p.category}</span>
      <h2 className="font-display mt-4 text-3xl font-extrabold sm:text-4xl">{p.title}</h2>
      {p.location && <p className="mt-2 flex items-center gap-2 text-sm text-zinc-300"><MapPin className="h-4 w-4 text-[#F26A1B]" />{p.location}</p>}
      <p className="mt-5 text-zinc-300">{p.text}</p>
      <span className="mt-8 inline-flex items-center gap-2 font-medium text-[#F26A1B]">View project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
    </div>
  </button>
);

const Card = ({ p, onOpen }) => (
  <motion.button layout initial={{ opacity: 0.4, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}
    data-testid={`portfolio-card-${p.id}`} onClick={() => onOpen(p)}
    className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#EDEDED] bg-white text-left transition-shadow hover:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.35)]">
    <div className="aspect-[4/3] overflow-hidden bg-[#EDEDED]">
      <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
    <div className="flex flex-1 flex-col p-6">
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#F26A1B]">{p.category}</span>
      <h3 className="font-display mt-2 text-xl font-bold text-[#111111]">{p.title}</h3>
      {p.location && <p className="mt-1 flex items-center gap-1.5 text-sm text-[#5F6368]"><MapPin className="h-3.5 w-3.5" />{p.location}</p>}
      <p className="mt-3 line-clamp-2 text-sm text-[#5F6368]">{p.text}</p>
    </div>
  </motion.button>
);

const Lightbox = ({ p, onClose }) => {
  useEffect(() => {
    const on = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [onClose]);
  return (
    <div data-testid="portfolio-lightbox" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md" onClick={onClose} data-lenis-prevent>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, ease }}
        onClick={(e) => e.stopPropagation()} className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[24px] bg-[#FAFAF8] md:grid-cols-5">
        <img src={p.image} alt={p.title} className="max-h-[55vh] w-full bg-[#1A1A1A] object-contain md:col-span-3 md:max-h-[80vh]" />
        <div className="p-7 md:col-span-2">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#F26A1B]">{p.category}</span>
          <h3 data-testid="portfolio-lightbox-title" className="font-display mt-2 text-2xl font-extrabold text-[#111111]">{p.title}</h3>
          {p.location && <p className="mt-2 flex items-center gap-1.5 text-sm text-[#5F6368]"><MapPin className="h-4 w-4" />{p.location}</p>}
          <p className="mt-4 text-[#5F6368]">{p.text}</p>
        </div>
        <button data-testid="portfolio-lightbox-close" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-[#1A1A1A] p-2 text-white"><X className="h-5 w-5" /></button>
      </motion.div>
    </div>
  );
};

const CTA = () => {
  const goTo = useGoTo();
  return (
    <section className="bg-[#FAFAF8] pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 rounded-[28px] bg-[#1A1A1A] p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Want results like these?</h2>
            <p className="mt-2 text-zinc-300">Tell us about your home or project and we'll call you back.</p>
          </div>
          <button data-testid="portfolio-cta-enquire" onClick={() => goTo("consult")} className="btn-primary">Start an enquiry <ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  );
};

export default function PortfolioPage() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, []);
  const featured = PROJECTS.find((p) => p.featured);
  const list = PROJECTS.filter((p) => (cat === "All" ? !p.featured : p.category === cat));
  return (
    <main data-testid="portfolio-page" className="bg-[#FAFAF8]">
      <SmoothScroll />
      <Nav />
      <Header />
      <section className="bg-[#FAFAF8] pb-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {cat === "All" && <Featured p={featured} onOpen={setOpen} />}
          <div className="mt-12 flex flex-wrap gap-2" data-testid="portfolio-filters">
            {CATEGORIES.map((c) => (
              <button key={c} data-testid={`portfolio-filter-${c.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${cat === c ? "border-[#F26A1B] bg-[#F26A1B] text-[#111111]" : "border-[#EDEDED] bg-white text-[#5F6368] hover:text-[#111111]"}`}>
                {c}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#5F6368]" data-testid="portfolio-count">{cat === "All" ? PROJECTS.length : list.length} projects</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <Card key={p.id} p={p} onOpen={setOpen} />)}
          </div>
        </div>
      </section>
      <CTA />
      <Footer />
      {open && <Lightbox p={open} onClose={() => setOpen(null)} />}
    </main>
  );
}
