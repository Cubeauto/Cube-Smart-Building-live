import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Factory, Layers, Cpu, Truck } from "lucide-react";
import { MODULAR_FAQ } from "../lib/services";
import { useSeo } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { BuildCompare } from "../components/site/BuildCompare";
import { BuildTimeline } from "../components/site/BuildTimeline";
import { HomeTypeCompare } from "../components/site/HomeTypeCompare";
import { Homes } from "../components/site/Homes";
import { PageCTA } from "../components/site/PageCTA";
import { Eyebrow } from "../components/site/Reveal";

const POINTS = [
  [Factory, "95% built in the factory", "Steel frame, cladding, services, linings, kitchen and smart systems are all completed indoors, out of the weather."],
  [Layers, "Single or double storey", "Start from a Monolith single storey or an Apex double storey design, then adjust the layout."],
  [Cpu, "Smart systems built in", "Automation, security, networking and energy are part of the factory build, not an add-on afterwards."],
  [Truck, "5% finished on site", "Finished modules arrive at your block to be set in place, joined, connected and handed over."],
];

export default function ModularHomesPage() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, []);
  useSeo({
    title: "Single and Double Storey Modular Homes | Cube Smart Building",
    keywords: "modular homes Australia, prefab homes Australia, factory built homes, single storey modular home, double storey modular home, steel frame modular homes, container homes Australia, metal frame homes, smart modular homes, modular home build time",
    description: "Single and double storey modular homes for Australia, 95% factory built with smart systems included. See indicative floor plans, facades and build times.",
    jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: MODULAR_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  });
  return (
    <main data-testid="modular-homes-page" className="bg-[#FAFAF8] text-[#111111]">
      <SmoothScroll />
      <Nav />
      <section data-testid="modular-homes-hero" className="relative flex min-h-[78svh] items-end overflow-hidden bg-[#1A1A1A] pb-14 pt-36 text-white lg:pb-20">
        <video data-testid="modular-homes-video" autoPlay muted loop playsInline preload="metadata" aria-label="Modular steel frame architecture" className="absolute inset-0 h-full w-full object-cover">
          <source src={`${process.env.PUBLIC_URL || ""}/hero-building.webm`} type="video/webm" />
          <source src={`${process.env.PUBLIC_URL || ""}/hero-building.mp4`} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/45 to-[#1A1A1A]/25" />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-white"><span className="h-2 w-2 bg-[#F26A1B]" />Cube Smart Building</p>
          <p data-testid="modular-homes-video-text" className="font-display mt-6 text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            <span className="block">Smart.</span><span className="block">Modular.</span><span className="block text-[#F26A1B]">Built differently.</span>
          </p>
          <p className="mt-6 max-w-xl text-base text-zinc-200 md:text-lg">We have changed how a home is built. Around 95% of the construction happens in our factory, so only the last 5% is left to do on your block.</p>
          <dl data-testid="modular-homes-split" className="mt-8 flex max-w-xl items-stretch gap-0 overflow-hidden border border-white/20">
            <div className="flex-[95] bg-[#F26A1B] px-5 py-4 text-[#111111]">
              <dt className="font-display text-4xl font-extrabold leading-none sm:text-5xl">95%</dt>
              <dd className="mt-1 text-sm font-semibold uppercase tracking-[0.12em]">Factory construction</dd>
            </div>
            <div className="min-w-[7.5rem] flex-[5] bg-white/10 px-5 py-4 backdrop-blur">
              <dt className="font-display text-4xl font-extrabold leading-none sm:text-5xl">5%</dt>
              <dd className="mt-1 text-sm font-semibold uppercase tracking-[0.12em]">On your site</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="relative overflow-hidden pb-16 pt-16 lg:pt-20">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>Modular homes</Eyebrow>
          <h1 data-testid="modular-homes-heading" className="font-display mt-6 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Modular homes, <span className="text-[#F26A1B]">ready to think.</span></h1>
          <p className="mt-6 max-w-2xl text-base text-[#5F6368] md:text-lg">Prefab modular homes for families, granny flats and dual living, for sites in Brisbane, on the Gold Coast and Australia-wide. Start with four sample designs. Open any home to see its floor plan, room sizes, facades and interiors, or send it straight to the package builder.</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-testid="modular-homes-points">
            {POINTS.map(([Icon, t, d]) => (
              <div key={t} className="rounded-[24px] border border-[#EDEDED] bg-white p-6">
                <Icon className="h-6 w-6 text-[#F26A1B]" />
                <h2 className="font-display mt-4 text-lg font-bold">{t}</h2>
                <p className="mt-2 text-sm text-[#5F6368]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <BuildCompare />
      <BuildTimeline />
      <HomeTypeCompare />
      <Homes onConfigure={(id) => navigate(`/?home=${id}#builder`)} />
      <section className="border-t border-[#EDEDED] py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-center text-3xl font-extrabold tracking-tight">Common questions</h2>
          <dl className="mt-6 divide-y divide-[#EDEDED]" data-testid="modular-homes-faq">
            {MODULAR_FAQ.map(([q, a]) => (
              <div key={q} className="py-5">
                <dt className="font-semibold">{q}</dt>
                <dd className="mt-2 text-[#5F6368]">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <PageCTA title="Found a home you like?" about="Modular homes" type="new" />
      <Footer />
    </main>
  );
}
