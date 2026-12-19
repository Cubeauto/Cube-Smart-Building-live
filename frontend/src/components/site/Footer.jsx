import { Facebook, Instagram, Linkedin, Youtube, ArrowUp } from "lucide-react";
import { CONTACT } from "../../lib/content";
import { Logo } from "./Logo";
import { useGoTo } from "../../lib/api";

const ICONS = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube };
const SITE = [["homes", "Homes"], ["smart", "Smart systems"], ["upgrade", "Upgrade an existing home"], ["process", "Process"], ["builder", "Build your package"], ["/portfolio", "Portfolio"], ["about", "Who we are"], ["consult", "Contact"]];

export const Footer = () => {
  const goTo = useGoTo();
  return (
  <footer data-testid="site-footer" className="grain relative overflow-hidden bg-[#1A1A1A] pt-24 text-zinc-300">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="h-20 w-auto" />
          <p className="font-display mt-6 max-w-sm text-2xl font-bold text-white" data-testid="footer-tagline">Engineered to think. <span className="text-[#F26A1B]">Built to last.</span></p>
          <p className="mt-3 max-w-sm text-sm text-zinc-400">Smart modular homes, delivered Australia-wide.</p>
          <div className="mt-8 flex gap-3">
            {CONTACT.socials.map((s) => {
              const Icon = ICONS[s.id];
              return <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} data-testid={`footer-social-${s.id}`} className="rounded-full border border-white/15 p-3 transition-colors hover:border-[#F26A1B] hover:text-[#F26A1B]"><Icon className="h-4 w-4" /></a>;
            })}
          </div>
        </div>
        <div className="md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">Site</p>
          <ul className="mt-5 space-y-3">{SITE.map(([id, l]) => <li key={id}><button data-testid={`footer-link-${id.replace("/", "")}`} onClick={() => goTo(id)} className="hover:text-white">{l}</button></li>)}</ul>
        </div>
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">Contact</p>
          <ul className="mt-5 space-y-3">
            <li><a href={CONTACT.phoneHref} className="text-lg font-semibold text-white hover:text-[#F26A1B]" data-testid="footer-phone">{CONTACT.phone}</a> <span className="text-sm">· {CONTACT.phoneNote}</span></li>
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-white" data-testid="footer-email">{CONTACT.email}</a></li>
            <li>{CONTACT.hours}</li>
            <li>Servicing {CONTACT.coverage}</li>
          </ul>
        </div>
      </div>
      <div className="font-display mt-20 select-none text-[24vw] font-extrabold leading-[0.8] tracking-tighter text-white/[0.06] md:text-[19vw]" aria-hidden="true">CUBE</div>
      <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {CONTACT.company}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <button onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0))} data-testid="footer-back-to-top" className="flex items-center gap-2 hover:text-white">Back to top <ArrowUp className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </div>
  </footer>
  );
};
