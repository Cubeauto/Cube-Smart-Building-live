import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { Socials } from "./Socials";
import { CONTACT, LICENCES, FOOTER_LOGOS } from "../../lib/content";
import { Logo } from "./Logo";
import { useGoTo } from "../../lib/api";

const SITE = [["smart", "Smart systems"], ["upgrade", "Upgrades"], ["process", "Process"], ["builder", "Build your package"], ["/portfolio", "Portfolio"], ["/blog", "Blog"], ["/smart-home", "Smart home guide"], ["/smart-home/brisbane", "Smart homes Brisbane"], ["/smart-home/gold-coast", "Smart homes Gold Coast"], ["/guides", "State & city guides"], ["faq", "FAQ"]];
const linkClass = "whitespace-nowrap text-left text-[13px] leading-5 text-zinc-400 transition-colors hover:text-white";

const SiteLink = ({ id, label, goTo }) => (id.startsWith("/")
  ? <Link to={id} data-testid={`footer-link-${id.slice(1).replace("/", "-")}`} className={linkClass}>{label}</Link>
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
          </div>
          <nav aria-label="Site" data-testid="footer-site-links" className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">Site</p>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 md:grid-cols-1 lg:grid-cols-2 xl:grid-flow-col xl:auto-cols-max xl:grid-cols-none xl:grid-rows-4 xl:justify-start xl:gap-x-9">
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
            <Socials prefix="footer" dark brand className="mt-5" />
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between" data-testid="footer-credentials">
          <ul className="flex flex-wrap gap-3">
            {FOOTER_LOGOS.map((l) => (
              <li key={l.id} data-testid={`footer-logo-${l.id}`} className="flex h-14 items-center gap-2 rounded-lg bg-white px-4 text-[#111111]">
                <img src={`${process.env.PUBLIC_URL || ""}${l.src}`} alt={l.alt} loading="lazy" className={`${l.height} w-auto`} />
                {l.caption && <span className="text-sm font-semibold">{l.caption}</span>}
              </li>
            ))}
          </ul>
          {LICENCES.length > 0 && (
            <ul data-testid="footer-licences" className="space-y-1 text-xs leading-5 text-zinc-300 lg:text-right">
              {LICENCES.map((l) => <li key={l.type}>{l.type} {l.number}, held by {l.holder}</li>)}
            </ul>
          )}
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pb-20 pt-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:pb-4">
          <p>© {new Date().getFullYear()} {CONTACT.company}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 whitespace-nowrap">
            <Link to="/privacy" data-testid="footer-privacy-link" className="hover:text-white">Privacy</Link>
            <Link to="/terms" data-testid="footer-terms-link" className="hover:text-white">Terms &amp; Conditions</Link>
            <button onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0))} data-testid="footer-back-to-top" className="flex items-center gap-2 hover:text-white">Back to top <ArrowUp className="h-3.5 w-3.5" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
};
