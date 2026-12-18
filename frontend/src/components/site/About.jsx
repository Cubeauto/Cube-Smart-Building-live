import { ShieldCheck, BadgeCheck, FileCheck, Images } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

// Bracketed items are placeholders until the business supplies the real details.
const TRUST = [
  [ShieldCheck, "Licensed electricians", "Electrical licence no. [to be added]"],
  [BadgeCheck, "ABB-free@home installer", "ABB partner status [to be confirmed]"],
  [FileCheck, "Workmanship warranty", "[Warranty terms to be added]"],
  [Images, "Projects & reviews", "[Real Cube projects and customer reviews coming soon]"],
];

export const About = () => (
  <section id="about" data-testid="about-section" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-24 text-[#111111] lg:py-32">
    <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
      <Reveal className="lg:col-span-5">
        <Eyebrow light>Who we are</Eyebrow>
        <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">One team, from switchboard to smart home.</h2>
        <p className="mt-6 text-lg leading-relaxed text-[#5F6368]">Cube Smart Building is a team of licensed electricians and smart-home specialists. We design, install and commission the electrical, automation, security, networking and energy systems in new modular homes, existing homes and builder projects.</p>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
        {TRUST.map(([Icon, title, detail]) => (
          <div key={title} data-testid={`trust-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="border border-[#EDEDED] bg-white p-7">
            <Icon className="h-6 w-6 text-[#F26A1B]" strokeWidth={1.5} />
            <p className="font-display mt-5 text-xl font-bold">{title}</p>
            <p className="mt-2 text-sm text-[#5F6368]">{detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
