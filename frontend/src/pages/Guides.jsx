import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { GUIDES, CITIES, guideFaq } from "../lib/guides";
import { HOMES } from "../lib/content";
import { useSeo, BUSINESS_REF } from "../lib/seo";
import { SMART_CITIES } from "../lib/smartCities";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { PageCTA } from "../components/site/PageCTA";
import { Eyebrow } from "../components/site/Reveal";

const useTop = (key) => useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, [key]);

const Shell = ({ testid, cta, children }) => (
  <main data-testid={testid} className="bg-[#FAFAF8] text-[#111111]">
    <SmoothScroll />
    <Nav />
    {children}
    <PageCTA title={cta} />
    <Footer />
  </main>
);

const guideLd = (g) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: `Smart modular homes ${g.in ?? "in"} ${g.name}`, serviceType: "Modular homes and smart home systems",
      provider: BUSINESS_REF,
      areaServed: { "@type": g.city ? "City" : "State", name: g.name, containedInPlace: { "@type": "Country", name: "Australia" } } },
    { "@type": "FAQPage", mainEntity: guideFaq(g).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
});

export function GuidesPage() {
  useTop("index");
  useSeo({
    title: "Smart and Modular Home Guides by State | Cube Smart Building",
    keywords: "modular homes NSW, modular homes Victoria, modular homes Queensland, modular homes Western Australia, modular homes South Australia, modular homes Tasmania, modular homes ACT, modular homes Northern Territory, smart home by state",
    description: "Guides to planning a smart modular home in every Australian state and territory: NSW, Victoria, Queensland, WA, SA, Tasmania, the ACT and the NT.",
  });
  return (
    <Shell testid="guides-page" cta="Tell us where you're building">
      <section className="relative overflow-hidden pb-14 pt-36 lg:pt-44">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>State guides</Eyebrow>
          <h1 data-testid="guides-heading" className="font-display mt-6 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Smart modular homes, <span className="text-[#F26A1B]">state by state.</span></h1>
          <p className="mt-6 max-w-2xl text-base text-[#5F6368] md:text-lg">Australia's climates are very different. Pick your state or territory to see what to plan for.</p>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12" data-testid="guides-list">
          {GUIDES.map((g) => (
            <Link key={g.id} to={`/guides/${g.id}`} data-testid={`guide-card-${g.id}`} className="group flex flex-col rounded-[24px] border border-[#EDEDED] bg-white p-6 transition-colors hover:border-[#F26A1B]">
              <span className="font-display text-5xl font-extrabold tracking-tight text-[#111111] transition-colors group-hover:text-[#F26A1B]">{g.short}</span>
              <span className="font-display mt-4 text-lg font-bold">{g.name}</span>
              <span className="mt-2 text-sm text-[#5F6368]">{g.places.slice(0, 3).join(" · ")}</span>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">Read guide <ArrowUpRight className="h-4 w-4 text-[#F26A1B]" /></span>
            </Link>
          ))}
        </div>
        <div className="mx-auto mt-16 max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Major cities</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4" data-testid="guides-cities">
            {CITIES.map((c) => (
              <Link key={c.id} to={`/guides/${c.id}`} data-testid={`guide-card-${c.id}`} className="group flex items-center justify-between rounded-[18px] border border-[#EDEDED] bg-white px-5 py-4 transition-colors hover:border-[#F26A1B]">
                <span className="font-display text-lg font-bold">{c.name}</span><ArrowUpRight className="h-4 w-4 text-[#F26A1B]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export default function GuidePage() {
  const { id } = useParams();
  const g = [...GUIDES, ...CITIES].find((x) => x.id === id);
  useTop(id);
  useSeo({
    title: g ? `Smart Modular Homes ${g.in ?? "in"} ${g.name} | Cube Smart Building` : "",
    keywords: g ? [`modular homes ${g.name}`, `modular homes ${g.short}`, `smart home ${g.name}`, `home automation ${g.short}`, `home security ${g.short}`, `solar and battery ${g.short}`, ...g.places.map((p) => `modular homes ${p}`)].join(", ") : "",
    description: g ? `Planning a modular home with smart systems ${g.in ?? "in"} ${g.name}: what the ${g.short} climate means for your home, which systems suit it, and how Cube Smart Building can help.` : "",
    jsonLd: g ? guideLd(g) : null,
  });
  if (!g) return <Navigate to="/guides" replace />;
  return (
    <Shell testid="guide-page" cta={`Building ${g.in ?? "in"} ${g.name}?`}>
      <section className="relative overflow-hidden pb-16 pt-36 lg:pt-44">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link to="/guides" data-testid="guide-back-link" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#5F6368] hover:text-[#111111]"><ArrowLeft className="h-4 w-4" /> All state guides</Link>
          <h1 data-testid="guide-heading" className="font-display mt-8 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Smart modular homes {g.in ?? "in"} <span className="text-[#F26A1B]">{g.name}.</span></h1>
          <p className="mt-6 max-w-3xl text-base text-[#5F6368] md:text-lg">{g.intro}</p>
          <ul className="mt-8 flex flex-wrap gap-2" data-testid="guide-places">
            {g.places.map((p) => <li key={p} className="inline-flex items-center gap-1.5 rounded-full border border-[#DADADA] bg-white px-3 py-1.5 text-sm"><MapPin className="h-3.5 w-3.5 text-[#F26A1B]" />{p}</li>)}
          </ul>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">What to plan for {g.in ?? "in"} {g.short}</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3" data-testid="guide-climate">
            {g.climate.map(([t, d], i) => (
              <div key={t} className="rounded-[24px] border border-[#EDEDED] bg-white p-6">
                <p className="font-mono text-xs text-[#F26A1B]">0{i + 1}</p>
                <h3 className="font-display mt-3 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[#5F6368]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#1A1A1A] py-20 text-white">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Smart systems that suit {g.short}</h2>
            <p className="mt-5 text-zinc-300 md:text-lg">{g.smart}</p>
            <p className="mt-4 text-zinc-400">Every Cube home can include ABB free@home automation, security, networking, solar and battery, chosen to suit how you live.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7" data-testid="guide-homes">
            {HOMES.map((h) => (
              <Link key={h.id} to={`/homes/${h.id}`} data-testid={`guide-home-${h.id}`} className="group overflow-hidden rounded-[20px] bg-white/5">
                <img src={h.image} alt={h.name} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="p-4">
                  <p className="font-display text-lg font-bold group-hover:text-[#F26A1B]">{h.name}</p>
                  <p className="text-sm text-zinc-400">{h.storeys === "single" ? "Single" : "Double"} storey · {h.area} · {h.beds} bed</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Common questions</h2>
          <dl className="mt-6 divide-y divide-[#EDEDED]" data-testid="guide-faq">
            {guideFaq(g).map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-2 text-[#5F6368]">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-[#5F6368]">General information only. Building rules, mapping and approvals differ between councils and change over time, so check what applies to your block.</p>
          <div className="mt-10 flex flex-wrap gap-2" data-testid="guide-others">
            {SMART_CITIES.filter((c) => c.id === g.id || g.id === "queensland").map((c) => <Link key={`smart-${c.id}`} to={`/smart-home/${c.id}`} className="rounded-full border border-[#F26A1B] px-4 py-2 text-sm font-medium">Smart home installers {c.name}</Link>)}
            {[...GUIDES, ...CITIES].filter((x) => x.id !== g.id).map((x) => <Link key={x.id} to={`/guides/${x.id}`} className="rounded-full border border-[#DADADA] px-4 py-2 text-sm font-medium hover:border-[#F26A1B]">{x.short}</Link>)}
          </div>
        </div>
      </section>
    </Shell>
  );
}
