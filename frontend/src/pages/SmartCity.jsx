import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SMART_CITIES } from "../lib/smartCities";
import { SERVICES } from "../lib/services";
import { CONTACT } from "../lib/content";
import { useSeo, BUSINESS_REF } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { LinHome } from "../components/site/LinHome";
import { PageCTA } from "../components/site/PageCTA";
import { Eyebrow } from "../components/site/Reveal";

const cityLd = (c) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: `Smart home installation ${c.in ?? "in"} ${c.name}`, serviceType: "Smart home automation", description: c.intro, provider: BUSINESS_REF,
      areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: "Queensland" } } },
    { "@type": "FAQPage", mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
});

export default function SmartCityPage() {
  const { id } = useParams();
  const c = SMART_CITIES.find((x) => x.id === id);
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, [id]);
  useSeo({ title: c ? `${c.seoTitle} | Cube` : "", description: c?.seoDescription, keywords: c?.keywords, jsonLd: c ? cityLd(c) : null });
  if (!c) return <Navigate to="/services/automation" replace />;
  return (
    <main data-testid="smart-city-page" className="bg-[#FAFAF8] text-[#111111]">
      <SmoothScroll />
      <Nav />
      <section className="relative overflow-hidden pb-16 pt-36 lg:pt-44">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>Smart homes · {c.name}</Eyebrow>
          <h1 data-testid="smart-city-heading" className="font-display mt-6 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Smart home installers, <span className="text-[#F26A1B]">{c.name}.</span></h1>
          <p className="mt-6 max-w-3xl text-base text-[#5F6368] md:text-lg">{c.intro}</p>
          <p className="mt-4 text-base md:text-lg">Call <a href={CONTACT.phoneHref} className="font-semibold underline decoration-[#F26A1B] underline-offset-4">{CONTACT.phone}</a> to talk about your home.</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label={`Areas around ${c.name}`}>
            {c.places.map((p) => <li key={p} className="inline-flex items-center gap-1.5 rounded-full border border-[#DADADA] bg-white px-3 py-1.5 text-sm"><MapPin className="h-3.5 w-3.5 text-[#F26A1B]" />{p}</li>)}
          </ul>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{c.planTitle}</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {c.plan.map(([t, d]) => (
              <div key={t} className="rounded-[24px] border border-[#EDEDED] bg-white p-6">
                <h3 className="font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[#5F6368]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#1A1A1A] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Systems we install in {c.name} homes</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(({ id: sid, icon: Icon, name, short }) => (
              <Link key={sid} to={`/services/${sid}`} data-testid={`smart-city-service-${sid}`} className="group border border-white/10 bg-[#242424] p-6 transition-colors hover:border-[#F26A1B]">
                <Icon className="h-7 w-7 text-[#F26A1B]" strokeWidth={1.5} />
                <h3 className="font-display mt-4 flex items-center gap-1 text-xl font-bold">{name} <ArrowUpRight className="h-4 w-4 text-[#F26A1B]" /></h3>
                <p className="mt-2 text-sm text-zinc-300">{short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{c.workTitle}</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.work.map(([t, d]) => (
              <div key={t} className="rounded-[24px] border border-[#EDEDED] bg-white p-6">
                <h3 className="font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[#5F6368]">{d}</p>
              </div>
            ))}
          </div>
          {c.id === "gold-coast" && <div className="mt-4"><LinHome /></div>}
          <Link to="/portfolio" className="btn-ghost mt-8 inline-flex">See the full portfolio <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Common questions</h2>
          <dl className="mt-6 divide-y divide-[#EDEDED]" data-testid="smart-city-faq">
            {c.faq.map(([q, a]) => (
              <div key={q} className="py-5">
                <dt className="font-semibold">{q}</dt>
                <dd className="mt-2 text-[#5F6368]">{a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link to="/smart-home" className="rounded-full border border-[#DADADA] px-4 py-2 text-sm font-medium hover:border-[#F26A1B]">Smart home guide</Link>
            <Link to={c.guide} className="rounded-full border border-[#DADADA] px-4 py-2 text-sm font-medium hover:border-[#F26A1B]">Building a modular home {c.in ?? "in"} {c.name}</Link>
            {SMART_CITIES.filter((x) => x.id !== c.id).map((x) => <Link key={x.id} to={`/smart-home/${x.id}`} className="rounded-full border border-[#DADADA] px-4 py-2 text-sm font-medium hover:border-[#F26A1B]">Smart homes {x.name}</Link>)}
          </div>
        </div>
      </section>
      <PageCTA title={`Planning a smart home ${c.in ?? "in"} ${c.name}?`} about={`Smart home ${c.in ?? "in"} ${c.name}`} type="upgrade" />
      <Footer />
    </main>
  );
}
