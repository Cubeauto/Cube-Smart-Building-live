import { Link } from "react-router-dom";
import { ShieldCheck, BadgeCheck, FileCheck, Images, ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

// Bracketed items are placeholders until the business supplies the real details.
const TRUST = [
  [ShieldCheck, "Licensed installers", "Licence no. [to be added]"],
  [BadgeCheck, "ABB-free@home installer", "ABB partner status [to be confirmed]"],
  [FileCheck, "Workmanship warranty", "[Warranty terms to be added]"],
  [Images, "Projects & reviews", "Real projects in our portfolio, from Byron Bay homes to Ipswich Hospital"],
];

export const About = () => (
  <section id="about" data-testid="about-section" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-24 text-[#111111] lg:py-32">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow light>Who we are</Eyebrow>
        <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">One team, from first plan to smart home.</h2>
        <p className="mt-6 text-lg leading-relaxed text-[#5F6368]">Cube Smart Building is a team of licensed installers and smart-home specialists. We design, install and commission the automation, security, networking and energy systems in new modular homes, existing homes and builder projects.</p>
        <Link to="/about" data-testid="about-story-link" className="btn-ghost mt-8 inline-flex">Read our story <ArrowRight className="h-4 w-4" /></Link>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map(([Icon, title, detail]) => (
          <div key={title} data-testid={`trust-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="flex flex-col items-center border border-[#EDEDED] bg-white p-7 text-center">
            <Icon className="h-6 w-6 text-[#F26A1B]" strokeWidth={1.5} />
            <p className="font-display mt-5 text-xl font-bold">{title}</p>
            <p className="mt-2 text-sm text-[#5F6368]">{detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
