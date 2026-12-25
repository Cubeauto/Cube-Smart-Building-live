import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Factory, Layers, Cpu, Truck } from "lucide-react";
import { useSeo } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { Homes } from "../components/site/Homes";
import { PageCTA } from "../components/site/PageCTA";
import { Eyebrow } from "../components/site/Reveal";

const POINTS = [
  [Factory, "Built in modules", "Each home is made as steel-framed modules and finished indoors, out of the weather."],
  [Layers, "Single or double storey", "Start from a Monolith single storey or an Apex double storey design, then adjust the layout."],
  [Cpu, "Smart systems built in", "Automation, security, networking and energy are wired in before the home reaches your block."],
  [Truck, "Delivered to your site", "Modules are transported to your block and joined on prepared footings."],
];

export default function ModularHomesPage() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, []);
  useSeo({
    title: "Modular Homes: Single and Double Storey Designs | Cube Smart Building",
    description: "Browse Cube Smart Building's single and double storey modular home designs for Australia, each with indicative floor plans, facade options and smart systems built in.",
  });
  return (
    <main data-testid="modular-homes-page" className="bg-[#FAFAF8] text-[#111111]">
      <SmoothScroll />
      <Nav />
      <section className="relative overflow-hidden pb-16 pt-36 lg:pt-44">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>Modular homes</Eyebrow>
          <h1 data-testid="modular-homes-heading" className="font-display mt-6 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Modular homes, <span className="text-[#F26A1B]">ready to think.</span></h1>
          <p className="mt-6 max-w-2xl text-base text-[#5F6368] md:text-lg">Four sample designs to start from. Open any home to see its floor plan, room sizes, facades and interiors, or send it straight to the package builder.</p>
          <div className="mt-12 aspect-[16/9] overflow-hidden rounded-[28px] border border-[#EDEDED] bg-[#EDEDED] md:aspect-[21/9]">
            <video data-testid="modular-homes-video" autoPlay muted loop playsInline preload="metadata" aria-label="Modular steel frame architecture" className="h-full w-full object-cover">
              <source src={`${process.env.PUBLIC_URL || ""}/hero-building.webm`} type="video/webm" />
              <source src={`${process.env.PUBLIC_URL || ""}/hero-building.mp4`} type="video/mp4" />
            </video>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-testid="modular-homes-points">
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
      <Homes onConfigure={(id) => navigate(`/?home=${id}#builder`)} />
      <PageCTA title="Found a home you like?" />
      <Footer />
    </main>
  );
}
