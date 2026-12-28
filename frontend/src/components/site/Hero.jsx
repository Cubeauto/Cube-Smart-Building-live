import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Phone } from "lucide-react";
import { SERVICES } from "../../lib/services";
import { IMG, CONTACT } from "../../lib/content";
import { scrollToId } from "../../lib/api";

const LINES = ["Engineered to think.", "Built to last."];
const ease = [0.22, 1, 0.36, 1];
const MaskLine = ({ text, i }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span className={`block ${i ? "text-[#F26A1B]" : ""}`} initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay: i ? 1.25 : 0.25, ease }}>
      {text}
    </motion.span>
  </span>
);

const fadeUp = (delay) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.8 } });

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} id="top" data-testid="hero-section" className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#1A1A1A] pb-16 pt-32 text-white">
      <motion.div style={{ scale, y: imgY }} className="absolute inset-0">
        <motion.img data-testid="hero-image" src={IMG.hero} alt="Contemporary Australian smart home at golden hour" className="h-full w-full object-cover"
          initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} />
      </motion.div>
      <div className="absolute inset-0 bg-[#1A1A1A]/70" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#1A1A1A] to-transparent" />
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 text-center sm:px-8">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} data-testid="hero-heading" className="font-mono text-xs uppercase tracking-[0.3em] text-[#F26A1B]">
          <span className="mr-3 inline-block h-2 w-2 bg-[#F26A1B]" />Smart modular homes and home automation, {CONTACT.coverage}
        </motion.h1>
        <p data-testid="hero-tagline" className="font-display mt-6 text-[2.5rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-[5.2rem]">
          {LINES.map((l, i) => <MaskLine key={l} text={l} i={i} />)}
        </p>
        <motion.p {...fadeUp(1.7)} data-testid="hero-subtitle" className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
          Cube Smart Building supplies modular homes, 95% factory built, and installs smart home systems across Australia. Automation, security, networking and energy are designed as one system, for a new modular home or the home you already live in.
        </motion.p>
        <motion.div {...fadeUp(1.85)} className="mt-9 flex flex-wrap justify-center gap-3">
          <button data-testid="hero-cta-configure" onClick={() => scrollToId("builder")} className="btn-primary">Build your package <ArrowDownRight className="h-4 w-4" /></button>
          <a data-testid="hero-cta-call" href={CONTACT.phoneHref} className="btn-ghost"><Phone className="h-4 w-4" /> {CONTACT.phone}</a>
        </motion.div>
        <motion.div {...fadeUp(2)} data-testid="hero-services" className="mt-12 grid w-full grid-cols-2 gap-3 lg:grid-cols-4">
          {SERVICES.map(({ id, icon: Icon, name, short }) => (
            <Link key={id} to={`/services/${id}`} data-testid={`hero-service-${id}`}
              className="glass group flex flex-col items-center px-4 py-6 text-center transition-colors duration-300 hover:border-[#F26A1B]">
              <Icon className="h-7 w-7 text-[#F26A1B]" strokeWidth={1.5} />
              <span className="font-display mt-4 flex items-center gap-1 text-lg font-bold text-white sm:text-xl">{name}<ArrowUpRight className="h-4 w-4 text-[#F26A1B] opacity-0 transition-opacity group-hover:opacity-100" /></span>
              <span className="mt-1.5 text-xs leading-snug text-zinc-300 sm:text-sm">{short}</span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
