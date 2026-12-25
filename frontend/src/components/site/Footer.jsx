import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, ArrowUp } from "lucide-react";
import { CONTACT } from "../../lib/content";
import { Logo } from "./Logo";
import { useGoTo } from "../../lib/api";

const ICONS = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube };
const SITE = [["/modular-homes", "Modular homes"], ["smart", "Smart systems"], ["upgrade", "Upgrades"], ["process", "Process"], ["builder", "Build your package"], ["/portfolio", "Portfolio"], ["/blog", "Blog"], ["/guides", "State guides"], ["consult", "Contact"]];
const linkClass = "whitespace-nowrap text-left text-[13px] leading-5 text-zinc-400 transition-colors hover:text-white";

const SiteLink = ({ id, label, goTo }) => (id.startsWith("/")
  ? <Link to={id} data-testid={`footer-link-${id.slice(1)}`} className={linkClass}>{label}</Link>
  : <button data-testid={`footer-link-${id}`} onClick={() => goTo(id)} className={linkClass}>{label}</button>);

export const Footer = () => {
  const goTo = useGoTo();
  return (
    <footer data-testid="site-footer" className="grain relative overflow-hidden bg-[#1A1A1A] pt-10 text-zinc-300">
      <div className="font-display pointer-events-none !absolute inset-x-0 top-1/2 !z-[1] -translate-y-1/2 select-none text-center text-[34vw] font-extrabold leading-none tracking-tighter text-white/[0.05] md:text-[17vw]" aria-hidden="true" data-testid="footer-wordmark">CUBE</div>
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo className="h-14 w-auto" />
            <p className="font-display mt-3 max-w-sm text-xl font-bold text-white" data-testid="footer-tagline">Engineered to think. <span className="text-[#F26A1B]">Built to last.</span></p>
            <p className="mt-1 max-w-sm text-sm text-zinc-400">Smart modular homes, delivered Australia-wide.</p>
            <div className="mt-4 flex gap-2">
              {CONTACT.socials.map((s) => {
                const Icon = ICONS[s.id];
                return <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} data-testid={`footer-social-${s.id}`} className="rounded-full border border-white/15 p-2.5 transition-colors hover:border-[#F26A1B] hover:text-[#F26A1B]"><Icon className="h-4 w-4" /></a>;
              })}
            </div>
          </div>
          <nav aria-label="Site" data-testid="footer-site-links" className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">Site</p>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 md:grid-flow-col md:auto-cols-max md:grid-cols-none md:grid-rows-2 md:justify-start md:gap-x-9">
              {SITE.map(([id, l]) => <SiteLink key={id} id={id} label={l} goTo={goTo} />)}
            </div>
          </nav>
          <div className="md:col-span-3 md:justify-self-end">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">Contact</p>
            <ul className="mt-4 space-y-1.5 text-sm">
              <li><a href={CONTACT.phoneHref} className="text-lg font-semibold text-white hover:text-[#F26A1B]" data-testid="footer-phone">{CONTACT.phone}</a></li>
              <li><a href={`mailto:${CONTACT.email}`} className="hover:text-white" data-testid="footer-email">{CONTACT.email}</a></li>
              <li>{CONTACT.hours}</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 py-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {CONTACT.company}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/admin?tab=blog" data-testid="footer-blog-admin-link" className="hover:text-white">Blog admin</Link>
            <button onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0))} data-testid="footer-back-to-top" className="flex items-center gap-2 hover:text-white">Back to top <ArrowUp className="h-3.5 w-3.5" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
};
