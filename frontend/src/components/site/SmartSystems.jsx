import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  Check, X, LayoutPanelTop, Lightbulb, Blinds, Music, Thermometer, Smartphone, DoorOpen, ShieldCheck, Wifi, Gauge, Sun, PlugZap,
} from "lucide-react";
import { Reveal } from "./Reveal";

const P = process.env.PUBLIC_URL || "";
const CONTROLS = ["Lighting & climate", "Heating, cooling & shading", "Motorised blinds & shutters", "Intercom & door access", "Multi-room music & media", "Energy & appliances", "Alexa, Google & Apple HomeKit", "Matter, Sonos, Miele, Velux & more"];
const PARTNERS = ["Philips Hue", "Ledvance", "Apple HomeKit", "Google Assistant", "Amazon Alexa", "Sonos", "SmartThings", "Matter", "Miele", "Velux", "Faber", "MotionBlinds", "Home Connect"];
export const SYSTEMS = [
  [LayoutPanelTop, "Wall touch panels", "OneTouch glass panels that control the whole home."],
  [Lightbulb, "Smart lighting", "Dimming, scenes and schedules in every room."],
  [Blinds, "Motorised blinds & curtains", "Blinds, curtains and shutters that move with the sun or a tap."],
  [Music, "Multi-room music", "Music in any room, streamed and controlled from one app."],
  [Thermometer, "Heating & cooling", "Climate zones you can control from anywhere."],
  [Smartphone, "One app & voice", "ABB-free@home app, wall panels, Alexa, Google and Siri."],
  [DoorOpen, "Intercom & door access", "Video door station, smart locks and gate control."],
  [ShieldCheck, "Security & CCTV", "Alarm, cameras and alerts on your phone."],
  [Wifi, "Networking & Wi-Fi", "Data cabling, network rack and strong Wi-Fi throughout."],
  [Gauge, "Energy monitoring", "See what your home uses and generates."],
  [Sun, "Solar & battery", "Rooftop solar with battery storage and backup."],
  [PlugZap, "EV charging", "ABB home EV charging that can run on your solar."],
];
const SWITCHES = [
  ["https://customer-assets-v7afamib.emergentagent.net/job_cubesmart-modular--8y1kmw41/artifacts/ef3c0f7c388feeb9_image.png", "Room controller with temperature display, scenes and room buttons", "Room controller"],
  ["https://customer-assets-v7afamib.emergentagent.net/job_cubesmart-modular--8y1kmw41/artifacts/506455837a48d4de_image.png", "Black wall switch with illuminated light guides", "Wall switch"],
];
const PANEL_ALT = "ABB-free@home OneTouch smart control panels in black and white glass";

const Panel = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} data-testid="abb-onetouch-zoom" className="group block w-full cursor-zoom-in bg-[#EFEFEC] p-6">
        <img src={`${P}/abb/onetouch.png`} alt={PANEL_ALT} className="mx-auto w-full max-w-sm object-contain transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
      </button>
      <p className="mt-3 text-sm text-zinc-300">OneTouch glass wall panels put the whole home at your fingertips. <span className="text-[#F26A1B]">Tap to enlarge.</span></p>
      <AnimatePresence>
        {open && (
          <motion.div key="lb" data-testid="abb-onetouch-lightbox" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex cursor-zoom-out items-center justify-center bg-black/90 p-6">
            <img src={`${P}/abb/onetouch.png`} alt={PANEL_ALT} className="max-h-[85vh] max-w-full object-contain" />
            <button type="button" aria-label="Close" data-testid="abb-onetouch-close" onClick={() => setOpen(false)} className="absolute right-6 top-6 text-zinc-300 hover:text-[#F26A1B]"><X className="h-7 w-7" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const AbbIntro = () => (
  <div className="grid gap-10 border border-white/10 bg-[#242424] p-7 md:grid-cols-12 md:p-12">
    <div className="md:col-span-6">
      <img src={`${P}/abb/logo.png`} alt="ABB" data-testid="abb-logo" className="mb-6 h-9 w-auto md:h-11" />
      <h3 className="font-display text-3xl font-extrabold leading-tight text-white md:text-4xl">Everything connected in one app.</h3>
      <p className="mt-5 leading-relaxed text-zinc-300">
        Cube Smart Building installs <span className="text-white">ABB-free@home®</span> to bring lighting, climate, blinds, intercom, music and compatible devices into one system — in a new modular home or the home you already live in.
      </p>
      <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {CONTROLS.map((c) => <li key={c} className="flex items-start gap-2.5 text-sm text-zinc-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A1B]" />{c}</li>)}
      </ul>
      <div className="mt-8 grid grid-cols-2 gap-4" data-testid="abb-switches">
        {SWITCHES.map(([src, alt, label], i) => (
          <figure key={label} data-testid={`abb-switch-${i}`} className="group">
            <div className="flex aspect-square items-center justify-center overflow-hidden bg-[#EFEFEC] p-4">
              <img src={src} alt={alt} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]" />
            </div>
            <figcaption className="mt-2 text-sm text-zinc-300">{label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
    <div className="md:col-span-6">
      <div className="bg-white p-5"><img src={`${P}/abb/ecosystem.png`} alt="ABB-free@home ecosystem and compatible brands" data-testid="abb-ecosystem" className="w-full object-contain" loading="lazy" /></div>
      <div className="mt-6"><Panel /></div>
    </div>
  </div>
);

export const SmartSystems = () => (
  <section id="smart" data-testid="smart-section" className="bg-[#1A1A1A] py-24 text-white lg:py-32">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal className="mx-auto mb-14 max-w-3xl text-center">
        <div>
          <p className="mb-5 flex items-center justify-center gap-3 font-mono text-xs uppercase text-[#F26A1B]"><span className="h-2 w-2 bg-[#F26A1B]" />Smart systems · Powered by ABB-free@home®</p>
          <h2 className="font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">One installer. Every system.</h2>
        </div>
        <p className="mt-6 leading-relaxed text-zinc-300 md:text-lg">Automation, security, networking, music and energy designed together and wired in during the build — so everything works as one.</p>
      </Reveal>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SYSTEMS.map(([Icon, t, d], i) => (
          <Reveal key={t} delay={(i % 4) * 0.05}>
            <div data-testid={`system-tile-${i}`} className="flex h-full flex-col items-center border border-white/10 bg-[#242424] p-6 text-center transition-colors duration-300 hover:border-[#F26A1B]/50">
              <Icon className="mb-5 h-6 w-6 text-[#F26A1B]" strokeWidth={1.5} />
              <p className="font-display text-lg font-bold text-white">{t}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14"><AbbIntro /></Reveal>
      <div data-testid="abb-partner-strip" className="mt-12 flex items-center gap-8 border-y border-white/10 py-6">
        <span className="shrink-0 font-mono text-xs uppercase text-zinc-300">Works with</span>
        <div className="min-w-0 flex-1">
          <Marquee speed={40} gradient={false} autoFill>
            {PARTNERS.map((p) => <span key={p} className="flex items-center"><span className="font-display whitespace-nowrap text-lg font-bold uppercase text-zinc-300">{p}</span><span className="mx-8 h-1.5 w-1.5 bg-[#F26A1B]" /></span>)}
          </Marquee>
        </div>
      </div>
    </div>
  </section>
);
