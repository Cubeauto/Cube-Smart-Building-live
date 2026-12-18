import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, Phone, Sun, BatteryCharging, Lock, Lightbulb } from "lucide-react";
import { IMG, CONTACT } from "../../lib/content";
import { scrollToId } from "../../lib/api";

const LINES = ["Modular homes,", "built in a factory.", "Wired to think."];
const ease = [0.22, 1, 0.36, 1];

const MaskLine = ({ text, i, accent }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className={`block ${accent ? "text-[#F26A1B]" : ""}`}
      initial={{ y: "105%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease }}
    >
      {text}
    </motion.span>
  </span>
);

const Chip = ({ icon: Icon, label, value, className, delay, style }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.7, ease }}
    style={style}
    className={`glass flex items-center gap-3 px-4 py-3 ${className}`}
  >
    <Icon className="h-4 w-4 text-[#F26A1B]" />
    <span className="leading-tight">
      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">{label}</span>
      <span className="block text-sm font-semibold text-white">{value}</span>
    </span>
  </motion.div>
);

const CHIPS = [[Sun, "Solar", "Generating"], [BatteryCharging, "Battery", "Charging"], [Lock, "Security", "Armed"], [Lightbulb, "Scene", "Evening"]];

const HeroChips = () => {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const onMove = (e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
  useEffect(() => {
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="[perspective:1200px]" data-testid="hero-chips">
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="flex flex-wrap gap-3 [transform-style:preserve-3d] lg:flex-col lg:items-end lg:gap-4">
        {CHIPS.map(([icon, label, value], i) => (
          <Chip key={label} icon={icon} label={label} value={value} delay={1.3 + i * 0.15}
            className={`relative lg:[transform:translateZ(var(--z))] ${i % 2 ? "lg:mr-10" : ""}`} style={{ "--z": `${40 + i * 15}px` }} />
        ))}
      </motion.div>
    </div>
  );
};

const HeroVideo = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  return (
    <motion.div style={{ scale, y }} className="absolute inset-0">
      <video data-testid="hero-video" className="h-full w-full object-cover" autoPlay muted loop playsInline poster={IMG.hero} preload="auto">
        <source src={`${process.env.PUBLIC_URL || ""}/hero-building.webm`} type="video/webm" />
        <source src={`${process.env.PUBLIC_URL || ""}/hero-building.mp4`} type="video/mp4" />
      </video>
    </motion.div>
  );
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section ref={ref} id="top" data-testid="hero-section" className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#1A1A1A] pb-16 pt-32 text-white lg:pb-20">
      <HeroVideo scrollYProgress={scrollYProgress} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/90 via-[#1A1A1A]/55 to-[#1A1A1A]/20" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#1A1A1A] to-transparent" />
      <div className="relative mx-auto grid w-full max-w-[1440px] items-end gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <motion.div style={{ y, opacity: fade }} className="lg:col-span-8">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="font-mono text-xs uppercase tracking-[0.3em] text-[#F26A1B]">
            <span className="mr-3 inline-block h-2 w-2 bg-[#F26A1B]" />Cube Smart Building · {CONTACT.coverage}
          </motion.p>
          <h1 data-testid="hero-heading" className="font-display mt-6 text-[2.7rem] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-6xl lg:text-[5.6rem]">
            {LINES.map((l, i) => <MaskLine key={l} text={l} i={i} accent={i === 2} />)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-8 max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">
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
          <div className="mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 backdrop-blur-md sm:grid-cols-4">
            {[["90%", "Built in factory"], ["~10", "Days per module"], ["1–2", "Storeys"], ["AU", "Wide delivery"]].map(([v, l]) => (
              <div key={l} className="bg-[#1A1A1A]/70 p-4">
                <div className="font-display text-2xl font-bold text-white">{v}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <div className="lg:col-span-4 lg:pb-4"><HeroChips /></div>
      </div>
    </section>
  );
};
