import { useEffect, useState } from "react";
import { useSeo } from "../lib/seo";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Loader2 } from "lucide-react";
import { useProjects, CATEGORIES, photoUrl } from "../lib/portfolio";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { ProjectCard } from "../components/site/ProjectCard";
import { PageCTA } from "../components/site/PageCTA";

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

const Featured = ({ p }) => (
  <Link to={`/portfolio/${p.id}`} data-testid="portfolio-featured" className="group grid w-full overflow-hidden rounded-[28px] bg-[#1A1A1A] text-left text-white lg:grid-cols-12">
    <div className="aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-auto lg:h-[460px]">
      <img src={photoUrl(p.photos?.[0])} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
    <div className="flex flex-col justify-end p-7 sm:p-10 lg:col-span-5">
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A1B]">Featured · {p.category}</span>
      <h2 className="font-display mt-4 text-3xl font-extrabold sm:text-4xl">{p.title}</h2>
      {p.location && <p className="mt-2 flex items-center gap-2 text-sm text-zinc-300"><MapPin className="h-4 w-4 text-[#F26A1B]" />{p.location}</p>}
      <p className="mt-5 text-zinc-300">{p.summary}</p>
      <span className="mt-8 inline-flex items-center gap-2 font-medium text-[#F26A1B]">View project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
    </div>
  </Link>
);

export default function PortfolioPage() {
  const { loading, items } = useProjects();
  const [cat, setCat] = useState("All");
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, []);
  useSeo({ title: "Smart Home and Automation Projects in Australia | Cube Smart Building", keywords: "smart home projects Australia, home automation portfolio, lighting control projects, access control projects, building management projects", description: "Browse smart home, lighting, security, access control, energy and building management projects in Australia, with photos and the systems installed in each." });
  const featured = items[0];
  const cats = ["All", ...CATEGORIES.filter((c) => items.some((p) => p.category === c)), ...new Set(items.map((p) => p.category).filter((c) => !CATEGORIES.includes(c)))];
  const list = items.filter((p) => (cat === "All" ? p !== featured : p.category === cat));
  return (
    <main data-testid="portfolio-page" className="bg-[#FAFAF8]">
      <SmoothScroll />
      <Nav />
      <Header />
      <section className="bg-[#FAFAF8] pb-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {loading && <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-[#F26A1B]" /></div>}
          {!loading && !items.length && <p data-testid="portfolio-empty" className="py-16 text-[#5F6368]">Projects are loading slowly right now. Please call us on 1300 991 272 to hear about our work.</p>}
          {cat === "All" && featured && <Featured p={featured} />}
          {items.length > 0 && (
            <>
              <div className="mt-12 flex flex-wrap gap-2" data-testid="portfolio-filters">
                {cats.map((c) => (
                  <button key={c} data-testid={`portfolio-filter-${c.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setCat(c)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${cat === c ? "border-[#F26A1B] bg-[#F26A1B] text-[#111111]" : "border-[#EDEDED] bg-white text-[#5F6368] hover:text-[#111111]"}`}>
                    {c}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-sm text-[#5F6368]" data-testid="portfolio-count">{cat === "All" ? items.length : list.length} projects</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => <ProjectCard key={p.id} p={p} />)}
              </div>
            </>
          )}
        </div>
      </section>
      <PageCTA title="Want results like these?" />
      <Footer />
    </main>
  );
}
