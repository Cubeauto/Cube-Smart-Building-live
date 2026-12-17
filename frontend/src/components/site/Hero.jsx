import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, Phone, Sun, BatteryCharging, Lock, Lightbulb } from "lucide-react";
import { IMG, CONTACT } from "../../lib/content";
import { scrollToId } from "../../lib/api";

const LINES = ["Modular homes,", "built in a factory.", "Wired to think."];
const ease = [0.22, 1, 0.36, 1];

const MaskLine = ({ text, i, accent }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className={`block ${accent ? "text-stroke" : ""}`}
      initial={{ y: "105%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease }}
    >
      {text}
    </motion.span>
  </span>
);

const Chip = ({ icon: Icon, label, value, className, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.7, ease }}
    className={`glass absolute flex items-center gap-3 rounded-2xl px-4 py-3 ${className}`}
  >
    <Icon className="h-4 w-4 text-[#B0602A]" />
    <span className="leading-tight">
      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C554C]">{label}</span>
      <span className="block text-sm font-semibold text-[#2B2620]">{value}</span>
    </span>
  </motion.div>
);

const HeroVisual = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={reset} className="relative [perspective:1400px]">
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.4, delay: 0.5, ease }}
          className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-[#2B2620]/10 sm:aspect-[5/4] lg:aspect-[4/5]"
        >
          <img src={IMG.hero} alt="Modern modular home at dusk" className="h-full w-full object-cover" data-testid="hero-image" />
          <div className="spotlight absolute inset-0" />
          <div className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.24em] text-white">Fig. 01 — Apex series, double storey</div>
        </motion.div>
        <Chip icon={Sun} label="Solar" value="Generating" className="-left-4 top-10 sm:-left-8 [transform:translateZ(60px)]" delay={1.3} />
        <Chip icon={BatteryCharging} label="Battery" value="Charging" className="-right-3 top-1/3 sm:-right-8 [transform:translateZ(80px)]" delay={1.45} />
        <Chip icon={Lock} label="Security" value="Armed" className="bottom-16 -left-3 sm:-left-10 [transform:translateZ(40px)]" delay={1.6} />
        <Chip icon={Lightbulb} label="Scene" value="Evening" className="-bottom-5 right-6 [transform:translateZ(70px)]" delay={1.75} />
      </motion.div>
    </div>
  );
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section ref={ref} id="top" data-testid="hero-section" className="grain relative overflow-hidden bg-[#FAF7F2] pb-20 pt-32 text-[#2B2620] lg:pb-28 lg:pt-40">
      <div className="blueprint absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <motion.div style={{ y, opacity: fade }} className="lg:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="font-mono text-xs uppercase tracking-[0.24em] text-[#9A5220]">
            Cube Smart Building Group · {CONTACT.coverage}
          </motion.p>
          <h1 data-testid="hero-heading" className="font-display mt-6 text-[2.6rem] font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-[5.4rem]">
            {LINES.map((l, i) => <MaskLine key={l} text={l} i={i} accent={i === 2} />)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-8 max-w-xl text-base leading-relaxed text-[#5C554C] md:text-lg">
            Single and double storey modular homes that arrive with ABB free@home automation, security, networking and solar + battery already built in.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8 }} className="mt-10 flex flex-wrap gap-3">
            <button data-testid="hero-cta-configure" onClick={() => scrollToId("builder")} className="btn-primary">
              Build your package <ArrowDownRight className="h-4 w-4" />
            </button>
            <a data-testid="hero-cta-call" href={CONTACT.phoneHref} className="btn-ghost">
              <Phone className="h-4 w-4" /> {CONTACT.phone}
            </a>
          </motion.div>
          <div className="mt-14 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#2B2620]/10 bg-[#2B2620]/10 sm:grid-cols-4">
            {[["90%", "Built in factory"], ["~10", "Days per module"], ["1–2", "Storeys"], ["AU", "Wide delivery"]].map(([v, l]) => (
              <div key={l} className="bg-[#FAF7F2] p-4">
                <div className="font-display text-2xl font-bold text-[#2B2620]">{v}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E665C]">{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <div className="lg:col-span-5"><HeroVisual /></div>
      </div>
    </section>
  );
};
