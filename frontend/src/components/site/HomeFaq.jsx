import { Link } from "react-router-dom";
import { Reveal, Eyebrow } from "./Reveal";

export const HOME_FAQ = [
  ["What does Cube Smart Building do?", "Cube Smart Building supplies modular homes and designs and installs the smart systems inside them: automation, security, networking and energy. The same systems can be added to a home you already live in.", "/modular-homes"],
  ["How is a Cube modular home built?", "About 95% of the home is built in the factory and about 5% is finished on your block. A modular build takes around 5 months start to finish, compared with around 12 months for a typical site build.", "/modular-homes"],
  ["Which home automation system do you install?", "We install ABB-free@home, which brings lighting, climate, blinds, music and door access into one system controlled from wall panels, an app or your voice.", "/services/automation"],
  ["What home security do you install?", "We install Ajax wireless intrusion alarms and NYX 24-hour colour CCTV, including PTZ cameras, with video intercom, smart locks and alerts to your phone.", "/services/security"],
  ["What home networking do you install?", "We install UniFi WiFi 6 networks with mesh coverage, structured data cabling and a tidy network rack, managed from one app.", "/services/networking"],
  ["Do you install solar, batteries and EV chargers?", "Yes. We design rooftop solar, Sigenergy battery storage, energy monitoring and EV charging to work together as one system.", "/services/energy"],
  ["Can you upgrade a home I already live in?", "Yes. Automation, security, networking and energy systems can all be added to an existing home, not only to a new modular build.", null],
  ["Do you service all of Australia?", "Yes. Cube Smart Building services customers Australia-wide, in every state and territory.", "/guides"],
];

export const homeFaqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: HOME_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export const HomeFaq = () => (
  <section id="faq" data-testid="home-faq" className="border-t border-[#EDEDED] bg-white py-24 text-[#111111] lg:py-28">
    <div className="mx-auto max-w-3xl px-5 sm:px-8">
      <Reveal className="text-center">
        <Eyebrow light>Common questions</Eyebrow>
        <h2 className="font-display mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">Quick answers.</h2>
      </Reveal>
      <dl className="mt-10 divide-y divide-[#EDEDED]">
        {HOME_FAQ.map(([q, a, to], i) => (
          <div key={q} className="py-5" data-testid={`home-faq-${i}`}>
            <dt className="font-semibold">{q}</dt>
            <dd className="mt-2 text-[#5F6368]">{a} {to && <Link to={to} className="font-semibold text-[#111111] underline decoration-[#F26A1B] underline-offset-4">Read more</Link>}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
