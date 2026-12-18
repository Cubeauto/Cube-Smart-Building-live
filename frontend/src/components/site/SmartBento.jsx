import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, ShieldCheck, Wifi, Sun, Zap, Sunrise, Moon, DoorOpen } from "lucide-react";
import { IMG } from "../../lib/content";
import { Reveal, Eyebrow } from "./Reveal";

const SCENES = {
  morning: { label: "Morning", icon: Sunrise, lights: [1, 1, 0, 1, 0, 1], blinds: 80 },
  away: { label: "Away", icon: DoorOpen, lights: [0, 0, 0, 0, 0, 0], blinds: 10 },
  night: { label: "Night", icon: Moon, lights: [0, 1, 0, 0, 1, 0], blinds: 0 },
};
const ROOMS = ["Kitchen", "Living", "Bed 1", "Bed 2", "Hall", "Patio"];

const Card = ({ children, className = "", testid }) => (
  <div data-testid={testid} className={`bento-card relative overflow-hidden rounded-[24px] border border-[#EDEDED] bg-[#EDEDED] ${className}`}>{children}</div>
);

const AbbCard = () => {
  const [scene, setScene] = useState("morning");
  const s = SCENES[scene];
  return (
    <Card testid="bento-abb" className="p-7 sm:p-9 md:col-span-4 md:row-span-2">
      <div className="flex items-center gap-3"><Cpu className="h-5 w-5 text-[#F26A1B]" /><span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5F6368]">Automation</span></div>
      <h3 className="font-display mt-5 text-3xl font-bold text-[#111111] sm:text-4xl">ABB free@home</h3>
      <p className="mt-3 max-w-md text-sm text-[#5F6368] sm:text-base">Lights, blinds, climate and scenes controlled from wall panels, voice or your phone. Try a scene:</p>
      <div className="mt-7 flex flex-wrap gap-2">
        {Object.entries(SCENES).map(([id, v]) => (
          <button key={id} data-testid={`abb-scene-${id}`} onClick={() => setScene(id)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${scene === id ? "border-[#F26A1B] bg-[#F26A1B]/10 text-[#111111]" : "border-[#111111]/15 text-[#5F6368] hover:border-[#111111]/40"}`}>
            <v.icon className="h-4 w-4" />{v.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {ROOMS.map((r, i) => (
          <div key={r} className="rounded-2xl border border-[#EDEDED] bg-white p-3">
            <motion.div animate={{ backgroundColor: s.lights[i] ? "#F26A1B" : "#D4D4D4", boxShadow: s.lights[i] ? "0 0 24px #F26A1B99" : "0 0 0 #0000" }} className="h-3 w-3 rounded-full" />
            <p className="mt-3 font-mono text-[11px] text-[#5F6368]">{r}</p>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#5F6368]"><span>Blinds</span><span data-testid="abb-blinds-value">{s.blinds}% open</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white"><motion.div animate={{ width: `${s.blinds}%` }} transition={{ duration: 0.8 }} className="h-full bg-[#F26A1B]" /></div>
      </div>
      <img src={IMG.panel} alt="Smart home wall panel" className="mt-8 h-44 w-full rounded-2xl object-cover md:h-52" loading="lazy" />
    </Card>
  );
};

const ImgCard = ({ testid, icon: Icon, tag, title, text, img, className }) => (
  <Card testid={testid} className={`group min-h-[260px] ${className}`}>
    {img && <img src={img} alt={title} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-90 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-100" />}
    <div className="absolute inset-0 bg-gradient-to-t from-[#EDEDED] via-[#EDEDED]/80 via-40% to-transparent to-75% to-transparent" />
    <div className="relative flex h-full flex-col justify-end p-7">
      <div className="flex items-center gap-2"><Icon className="h-4 w-4 text-[#F26A1B]" /><span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5F6368]">{tag}</span></div>
      <h3 className="font-display mt-3 text-2xl font-bold text-[#111111]">{title}</h3>
      <p className="mt-2 text-sm text-[#5F6368]">{text}</p>
    </div>
  </Card>
);

export const SmartBento = () => (
  <section id="smart" data-testid="smart-section" className="grain relative border-t border-[#EDEDED] bg-[#FAFAF8] text-[#111111] lg:py-36">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal>
        <Eyebrow>02 — Smart systems</Eyebrow>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <h2 className="font-display text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl lg:col-span-7 lg:text-6xl">One installer.<br /><span className="text-stroke">Every system.</span></h2>
          <p className="text-base text-[#5F6368] md:text-lg lg:col-span-5 lg:self-end">Automation, security, networking and energy designed together and pre-wired in the factory — so everything talks to everything from the day you move in.</p>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="mt-16">
        <div className="grid auto-rows-[minmax(260px,auto)] gap-4 md:grid-cols-6">
          <AbbCard />
          <ImgCard testid="bento-security" icon={ShieldCheck} tag="CCTV · Alarm · Intercom" title="Security" text="Cameras, alarm, video intercom and access control with alerts on your phone." img={IMG.cctv} className="md:col-span-2" />
          <ImgCard testid="bento-networking" icon={Wifi} tag="Data · Wi-Fi" title="Networking" text="Structured data cabling, a network rack and strong Wi-Fi in every room." img={IMG.night} className="md:col-span-2" />
          <ImgCard testid="bento-energy" icon={Sun} tag="Energy" title="Solar + Battery" text="Rooftop solar and home battery storage to cut bills and keep power on." img={IMG.solar} className="md:col-span-3" />
          <ImgCard testid="bento-ev" icon={Zap} tag="ABB Terra" title="EV Charging" text="A home EV charger that can run on your own solar." img={IMG.hero} className="md:col-span-3" />
        </div>
      </Reveal>
    </div>
  </section>
);
