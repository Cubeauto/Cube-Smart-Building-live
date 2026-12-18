import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  Check, X, Lightbulb, Blinds, Thermometer, Smartphone, DoorOpen, Video, ShieldCheck, Wifi, Gauge, BatteryCharging, Zap, Cpu,
} from "lucide-react";
import { Reveal } from "./Reveal";

const P = process.env.PUBLIC_URL || "";
const CONTROLS = [
  "Lighting & climate control", "Heating, cooling & shading", "Motorised blinds & shutters", "Smart intercom & door access",
  "Multimedia & multi-room audio", "Energy efficiency & appliances", "Voice assistants — Alexa, Google & HomeKit", "Matter, SmartThings, Sonos, Miele, Velux & more",
];
const PARTNERS = ["Philips Hue", "Ledvance", "Apple HomeKit", "Google Assistant", "Amazon Alexa", "Sonos", "Sonoro", "SmartThings", "Matter", "Miele", "eve by ABB", "Velux", "Faber", "CoolAutomation", "MotionBlinds", "Home Connect", "wibutler"];
const FEATURES = [
  [Lightbulb, "Smart lighting & switching"], [Blinds, "Automated blinds & curtains"], [Thermometer, "Heating & cooling control"], [Smartphone, "Smart scenes & mobile control"],
  [DoorOpen, "Door & gate control"], [Video, "Video intercom"], [ShieldCheck, "Security & CCTV"], [Wifi, "Home networking"],
  [Gauge, "Energy monitoring"], [BatteryCharging, "Solar & battery management"], [Zap, "EV charging"], [Cpu, "Integrated from day one"],
];
const ONETOUCH_ALT = "ABB-free@home OneTouch smart control panels in black and white glass";

const Intro = () => (
  <div className="border border-white/10 bg-[#161618] p-7 md:p-12">
    <div className="grid items-start gap-10 md:grid-cols-12">
      <div className="md:col-span-5">
        <img src={`${P}/abb/logo.png`} alt="ABB" data-testid="abb-logo" className="mb-7 h-9 w-auto md:h-11" />
        <h3 className="font-display block text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl">
          ABB Smart Home<span className="text-[#F56801]">.</span><br />Everything connected in one app.
        </h3>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#F56801]">One home · One app · Endless possibilities</p>
        <p className="mt-5 max-w-xl leading-relaxed text-zinc-400">
          With <span className="text-white">ABB-free@home®</span>, Cube Automation brings your smart home systems together into one intelligent platform — control lighting, climate, shading, intercom, multimedia and compatible devices through one seamless experience. New <span className="text-white">ABB-free@home® Addons</span> plus open <span className="text-white">Cloud & Local APIs</span> keep the ecosystem growing.
        </p>
        <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {CONTROLS.map((c) => (
            <li key={c} className="flex items-start gap-2.5 text-sm leading-snug text-zinc-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F56801]" />{c}</li>
          ))}
        </ul>
      </div>
      <Visuals />
    </div>
  </div>
);

const Visuals = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:col-span-7">
      <div className="bg-white p-5 md:p-7">
        <img src={`${P}/abb/ecosystem.png`} alt="ABB-free@home ecosystem — works with Philips Hue, Apple HomeKit, Google Assistant, Amazon Alexa, Sonos, SmartThings, Matter, Miele, Velux and more" data-testid="abb-ecosystem" className="w-full object-contain" loading="lazy" />
      </div>
      <p className="mt-3 text-xs text-zinc-400">ABB-free@home® ecosystem — now with Addons and Cloud & Local APIs, integrating Philips Hue, Apple HomeKit, Google Assistant, Amazon Alexa, Sonos, Matter, SmartThings, Miele, Velux and more.</p>
      <button type="button" onClick={() => setOpen(true)} data-testid="abb-onetouch-zoom" className="group mt-6 block w-full cursor-zoom-in bg-[#EFEFEC] p-6 md:p-8">
        <img src={`${P}/abb/onetouch.png`} alt={ONETOUCH_ALT} className="mx-auto w-full max-w-md object-contain transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
      </button>
      <p className="mt-3 text-xs text-zinc-400">ABB-free@home® OneTouch — wall-mounted glass touch panels that put the whole home at your fingertips, in black or white. <span className="text-[#F56801]">Tap to enlarge.</span></p>
      <AnimatePresence>
        {open && (
          <motion.div key="lightbox" data-testid="abb-onetouch-lightbox" onClick={() => setOpen(false)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex cursor-zoom-out items-center justify-center bg-black/90 p-6 backdrop-blur-md">
            <motion.img src={`${P}/abb/onetouch.png`} alt={ONETOUCH_ALT} initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="max-h-[85vh] max-w-full object-contain" />
            <button type="button" aria-label="Close" data-testid="abb-onetouch-close" onClick={() => setOpen(false)} className="absolute right-6 top-6 text-zinc-300 hover:text-[#F56801]"><X className="h-7 w-7" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const AbbSmartHome = () => (
  <section id="abb" data-testid="abb-smart-home-section" className="relative bg-[#0A0A0C] pb-24 text-white lg:pb-36">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="mb-14 grid items-end gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-8">
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-[#F56801]"><span className="h-2 w-2 bg-[#F56801]" />Smart Home · Powered by ABB-free@home®</p>
          <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Technology built in — not bolted on.</h2>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-4">
          <p className="leading-relaxed text-zinc-400">Every Cube home runs on <span className="text-white">ABB-free@home®</span> — a premium, future-proof automation system wired in during construction so every device works as one.</p>
        </Reveal>
      </div>
      <Reveal delay={0.1}><Intro /></Reveal>
      <div data-testid="abb-partner-strip" className="my-14 flex items-center gap-8 border-y border-white/10 py-6">
        <span className="shrink-0 font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">Works with</span>
        <div className="min-w-0 flex-1">
          <Marquee speed={40} gradient={false} autoFill>
            {PARTNERS.map((p) => (
              <span key={p} className="flex items-center"><span className="font-display whitespace-nowrap text-lg font-extrabold uppercase tracking-widest text-zinc-400 md:text-xl">{p}</span><span className="mx-8 h-1.5 w-1.5 shrink-0 bg-[#F56801]" /></span>
            ))}
          </Marquee>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {FEATURES.map(([Icon, t], i) => (
          <Reveal key={t} delay={(i % 4) * 0.06}>
            <motion.div whileHover={{ y: -5 }} data-testid={`abb-feature-${i}`} className="h-full border border-white/10 bg-[#161618] p-6 transition-colors duration-300 hover:border-[#F56801]/40">
              <Icon className="mb-6 h-6 w-6 text-[#F56801]" strokeWidth={1.5} />
              <p className="font-medium leading-snug text-white">{t}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
