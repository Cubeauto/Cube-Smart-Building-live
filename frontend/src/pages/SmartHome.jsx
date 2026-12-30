import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { SMART_HOME } from "../lib/smartHome";
import { SMART_CITIES } from "../lib/smartCities";
import { useSeo, BUSINESS_REF, SITE_URL } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { PageCTA } from "../components/site/PageCTA";
import { LinHome } from "../components/site/LinHome";
import { Eyebrow } from "../components/site/Reveal";

const TITLE = "Smart Homes Australia: What They Do and How to Plan One";
const DESC = "What a smart home includes, wired or wireless, how to plan one for a new or existing home in Australia, and what to ask an installer before you sign.";
const LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", headline: TITLE, description: DESC, inLanguage: "en-AU", mainEntityOfPage: `${SITE_URL}/smart-home`, author: BUSINESS_REF, publisher: BUSINESS_REF },
    { "@type": "FAQPage", mainEntity: SMART_HOME.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};
const wrap = "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12";
const h2 = "font-display text-3xl font-extrabold tracking-tight sm:text-4xl";
const pill = "rounded-full border border-[#DADADA] px-4 py-2 text-sm font-medium hover:border-[#F26A1B]";

export default function SmartHomePage() {
  useEffect(() => { window.scrollTo(0, 0); window.__lenis?.scrollTo(0, { immediate: true }); }, []);
  useSeo({ title: TITLE, description: DESC, keywords: "smart home, smart home Australia, smart home installer, smart home system, home automation, ABB free@home, wireless smart home, smart home new build", jsonLd: LD });
  return (
    <main data-testid="smart-home-page" className="bg-[#FAFAF8] text-[#111111]">
      <SmoothScroll />
      <Nav />
      <section className="relative overflow-hidden pb-16 pt-36 lg:pt-44">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className={`relative ${wrap}`}>
          <Eyebrow light>Smart home guide</Eyebrow>
          <h1 data-testid="smart-home-heading" className="font-display mt-6 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Smart homes in Australia: <span className="text-[#F26A1B]">what they do and how to plan one.</span></h1>
          <p className="mt-6 max-w-3xl text-base text-[#5F6368] md:text-lg">{SMART_HOME.intro}</p>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] py-20">
        <div className={wrap}>
          <h2 className={h2}>What does a smart home include?</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {SMART_HOME.parts.map(([t, d, to]) => (
              <Link key={t} to={to} className="group rounded-[24px] border border-[#EDEDED] bg-white p-6 transition-colors hover:border-[#F26A1B]">
                <h3 className="font-display flex items-center gap-1 text-xl font-bold">{t} <ArrowUpRight className="h-4 w-4 text-[#F26A1B]" /></h3>
                <p className="mt-2 text-[#5F6368]">{d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] bg-white py-20">
        <div className={wrap}>
          <h2 className={h2}>Wired or wireless?</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {SMART_HOME.choices.map(([t, d]) => (
              <div key={t}>
                <h3 className="font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[#5F6368]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] py-20">
        <div className={`grid gap-14 lg:grid-cols-2 ${wrap}`}>
          <div>
            <h2 className={h2}>How to plan a smart home</h2>
            <ol className="mt-8 space-y-6">
              {SMART_HOME.steps.map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="font-display text-2xl font-extrabold text-[#F26A1B]">{i + 1}</span>
                  <div><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-[#5F6368]">{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className={h2}>What to ask an installer</h2>
            <ul className="mt-8 space-y-4">
              {SMART_HOME.ask.map((q) => <li key={q} className="flex gap-3 text-[#3C4043] md:text-lg"><Check className="mt-1 h-5 w-5 shrink-0 text-[#F26A1B]" />{q}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] py-20">
        <div className={wrap}>
          <h2 className={h2}>A smart home we worked on</h2>
          <div className="mt-10"><LinHome /></div>
        </div>
      </section>
      <section className="border-t border-[#EDEDED] py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Common questions</h2>
          <dl className="mt-6 divide-y divide-[#EDEDED]" data-testid="smart-home-faq">
            {SMART_HOME.faq.map(([q, a]) => (
              <div key={q} className="py-5">
                <dt className="font-semibold">{q}</dt>
                <dd className="mt-2 text-[#5F6368]">{a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-2">
            {SMART_CITIES.map((c) => <Link key={c.id} to={`/smart-home/${c.id}`} className={pill}>Smart homes {c.name}</Link>)}
            <Link to="/portfolio" className={pill}>Our projects</Link>
          </div>
        </div>
      </section>
      <PageCTA title="Planning a smart home?" about="Smart home" type="upgrade" />
      <Footer />
    </main>
  );
}
