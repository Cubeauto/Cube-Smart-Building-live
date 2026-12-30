import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { SERVICES } from "../lib/services";
import { useSeo, BUSINESS_REF } from "../lib/seo";
import { SMART_CITIES } from "../lib/smartCities";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { PageCTA } from "../components/site/PageCTA";
import { Reveal, Eyebrow } from "../components/site/Reveal";
import { AbbIntro } from "../components/site/SmartSystems";

const serviceLd = (s) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: s.title, serviceType: s.title, description: s.intro,
      provider: BUSINESS_REF, areaServed: { "@type": "Country", name: "Australia" } },
    { "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
});

export default function ServicePage() {
  const { id } = useParams();
  const s = SERVICES.find((x) => x.id === id);
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, [id]);
  useSeo({
    title: s ? `${s.seoTitle || `${s.title} for Australian Homes`} | Cube Smart Building` : "",
    description: s ? s.seoDescription || s.intro : "",
    keywords: s ? s.keywords : "",
    jsonLd: s ? serviceLd(s) : null,
  });
  if (!s) return <Navigate to="/" replace />;
  const Icon = s.icon;
  return (
    <main data-testid="service-page" className="bg-[#FAFAF8] text-[#111111]">
      <SmoothScroll />
      <Nav />
      {s.banner && (
        <div data-testid="service-banner" className="bg-[#0B0D12] pt-[84px]">
          <img src={s.banner} alt={s.bannerAlt} className="block w-full" />
        </div>
      )}
      <section className={`relative overflow-hidden pb-16 text-center ${s.banner ? "pt-16 lg:pt-20" : "pt-36 lg:pt-44"} ${s.video ? "bg-[#1A1A1A] text-white lg:pb-24 lg:pt-56" : ""}`}>
        {s.video ? (
          <>
            <video key={s.video} data-testid="service-video" src={s.video} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[#1A1A1A]/65" />
          </>
        ) : <div className="blueprint absolute inset-0 opacity-60" />}
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Icon className="mx-auto h-10 w-10 text-[#F26A1B]" strokeWidth={1.5} />
          <div className="mt-6"><Eyebrow light={!s.video}>Smart building · {s.name}</Eyebrow></div>
          <h1 data-testid="service-heading" className="font-display mt-6 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">{s.title} <span className="text-[#F26A1B]">{s.accent}</span></h1>
          <p className={`mx-auto mt-6 max-w-2xl text-base md:text-lg ${s.video ? "text-zinc-200" : "text-[#5F6368]"}`}>{s.intro}</p>
        </div>
      </section>
      {s.id === "automation" && (
        <section data-testid="service-abb" className="bg-[#1A1A1A] py-16 text-white lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><Reveal><AbbIntro /></Reveal></div>
        </section>
      )}
      <section data-testid="service-about" className="border-t border-[#EDEDED] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{s.about.heading}</h2>
          {s.about.text.map((t) => <p key={t} className="mt-5 text-[#5F6368] md:text-lg">{t}</p>)}
          <p className="mt-5 text-[#5F6368] md:text-lg">
            We work in {SMART_CITIES.map((c, i) => <span key={c.id}>{i > 0 && " and "}{c.in ? "the " : ""}<Link to={`/smart-home/${c.id}`} className="font-semibold text-[#111111] underline decoration-[#F26A1B] underline-offset-4">{c.name}</Link></span>)}, and Australia-wide.
          </p>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-center text-3xl font-extrabold tracking-tight sm:text-4xl">What's included</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="service-features">
            {s.features.map(([t, d]) => (
              <div key={t} className="flex flex-col items-center border border-[#EDEDED] bg-white p-7 text-center">
                <Check className="h-6 w-6 text-[#F26A1B]" />
                <h3 className="font-display mt-4 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[#5F6368]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#1A1A1A] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-center text-3xl font-extrabold tracking-tight sm:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3" data-testid="service-steps">
            {s.steps.map((t, i) => (
              <li key={t} className="border border-white/10 bg-[#242424] p-7 text-center">
                <span className="font-display text-4xl font-extrabold text-[#F26A1B]">0{i + 1}</span>
                <p className="mt-4 text-zinc-200 md:text-lg">{t}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-8 max-w-2xl text-center text-zinc-400">Available in a new Cube modular home or as an upgrade to the home you already live in.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-center text-3xl font-extrabold tracking-tight">Common questions</h2>
          <dl className="mt-6 divide-y divide-[#EDEDED]" data-testid="service-faq">
            {s.faq.map(([q, a]) => (
              <div key={q} className="py-5">
                <dt className="font-semibold">{q}</dt>
                <dd className="mt-2 text-[#5F6368]">{a}</dd>
              </div>
            ))}
          </dl>
          {s.id === "automation" && (
            <div className="mt-8 flex flex-wrap justify-center gap-2" data-testid="service-cities">
              <Link to="/smart-home" className="rounded-full border border-[#DADADA] px-4 py-2 text-sm font-medium hover:border-[#F26A1B]">Smart home guide</Link>
              {SMART_CITIES.map((c) => <Link key={c.id} to={`/smart-home/${c.id}`} className="rounded-full border border-[#DADADA] px-4 py-2 text-sm font-medium hover:border-[#F26A1B]">Smart homes {c.name}</Link>)}
            </div>
          )}
        </div>
      </section>
      <PageCTA title={`Talk to us about ${s.name.toLowerCase()}`} about={`${s.name} service`} type="upgrade" />
      <Footer />
    </main>
  );
}
