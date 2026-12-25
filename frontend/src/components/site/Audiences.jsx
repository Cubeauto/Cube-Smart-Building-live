import { Home, Wrench, HardHat, ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const PATHS = [
  ["new", Home, "Build a new modular home", "Single or double storey, 95% built in our factory and finished on your block, with the smart systems already in.", "See modular homes", "/modular-homes"],
  ["upgrade", Wrench, "Upgrade my existing home", "Add ABB-free@home, security, networking, blinds, music, solar and battery to the home you live in now.", "Plan my upgrade", "consult"],
  ["builder", HardHat, "Builders & developers", "Smart-home packages, automation and commissioning for your projects, from one team.", "Talk about a project", "consult"],
];

export const Audiences = ({ onPick }) => (
  <section id="upgrade" data-testid="audiences-section" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-24 text-[#111111] lg:py-32">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow light>Who we help</Eyebrow>
        <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">New build, existing home or builder project.</h2>
      </Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {PATHS.map(([id, Icon, title, text, cta, target], i) => (
          <Reveal key={id} delay={i * 0.06}>
            <div data-testid={`audience-card-${id}`} className="flex h-full flex-col items-center border border-[#EDEDED] bg-white p-8 text-center">
              <Icon className="h-7 w-7 text-[#F26A1B]" strokeWidth={1.5} />
              <h3 className="font-display mt-6 text-2xl font-bold">{title}</h3>
              <p className="mt-3 flex-1 text-[#5F6368]">{text}</p>
              <button data-testid={`audience-cta-${id}`} onClick={() => onPick(id, target)} className="btn-primary mt-8">{cta} <ArrowRight className="h-4 w-4" /></button>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
