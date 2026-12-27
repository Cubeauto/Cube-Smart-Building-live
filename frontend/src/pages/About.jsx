import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../lib/services";
import { useSeo } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { PageCTA } from "../components/site/PageCTA";
import { Reveal, Eyebrow } from "../components/site/Reveal";

const STORY = [
  ["2020", "Cube is born.", "We started as Cube Automation, a smart home and automation business on the Gold Coast."],
  ["2024", "We add electrical.", "One team could now look after the wiring as well as the smart systems, from the switchboard to the app."],
  ["Now", "Cube Smart Building.", "We pair modular homes with a full smart fit-out done in the factory."],
];

export default function AboutPage() {
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, []);
  useSeo({
    title: "About Cube Smart Building: Our Story | Smart Building Australia-Wide",
    keywords: "about Cube Smart Building, Cube Automation Gold Coast, smart building company Australia, modular home builder Australia",
    description: "Cube started in 2020 as Cube Automation on the Gold Coast, added electrical in 2024, and is now Cube Smart Building: modular homes with a full smart fit-out done in the factory, servicing Australia-wide.",
  });
  return (
    <main data-testid="about-page" className="bg-[#FAFAF8] text-[#111111]">
      <SmoothScroll />
      <Nav />
      <section className="relative overflow-hidden pb-20 pt-36 text-center lg:pt-44">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Eyebrow light>About us</Eyebrow>
          <h1 data-testid="about-heading" className="font-display mt-6 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">From smart homes <span className="text-[#F26A1B]">to smart buildings.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-[#5F6368] md:text-lg">Our story, in three steps.</p>
        </div>
      </section>

      <section data-testid="about-story" className="grain relative bg-[#1A1A1A] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ol className="relative grid gap-14 md:grid-cols-3 md:gap-8">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[2.9rem] hidden h-px bg-white/15 md:block lg:top-[3.6rem]" />
            {STORY.map(([year, title, text], i) => (
              <Reveal key={year} delay={i * 0.12}>
                <li data-testid={`about-story-${year.toLowerCase()}`} className="relative flex flex-col items-center text-center">
                  <span className="font-display relative bg-[#1A1A1A] px-5 text-6xl font-extrabold leading-none tracking-tight text-[#F26A1B] lg:text-7xl">{year}</span>
                  <span aria-hidden="true" className="mt-6 h-3 w-3 rotate-45 bg-[#F26A1B]" />
                  <h2 className="font-display mt-6 text-2xl font-bold sm:text-3xl">{title}</h2>
                  <p className="mt-3 max-w-sm text-zinc-300 md:text-lg">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
          <Eyebrow light>What we do today</Eyebrow>
          <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">One team, every system.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-testid="about-services">
            <Link to="/modular-homes" data-testid="about-link-modular-homes" className="group flex flex-col items-center border border-[#111111] bg-[#111111] p-7 text-white transition-colors hover:border-[#F26A1B]">
              <span className="font-display text-xl font-bold">Modular homes</span>
              <span className="mt-2 text-sm text-zinc-300">Single and double storey designs</span>
              <ArrowUpRight className="mt-5 h-5 w-5 text-[#F26A1B]" />
            </Link>
            {SERVICES.map(({ id, icon: Icon, name, short }) => (
              <Link key={id} to={`/services/${id}`} data-testid={`about-link-${id}`} className="group flex flex-col items-center border border-[#EDEDED] bg-white p-7 transition-colors hover:border-[#F26A1B]">
                <Icon className="h-6 w-6 text-[#F26A1B]" strokeWidth={1.5} />
                <span className="font-display mt-4 text-xl font-bold">{name}</span>
                <span className="mt-2 text-sm text-[#5F6368]">{short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageCTA title="Start your project with Cube" />
      <Footer />
    </main>
  );
}
