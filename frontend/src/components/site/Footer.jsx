import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, ArrowUp } from "lucide-react";
import { CONTACT } from "../../lib/content";
import { Logo } from "./Logo";
import { useGoTo } from "../../lib/api";

const ICONS = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube };
const SITE = [["homes", "Homes"], ["smart", "Smart systems"], ["process", "Process"], ["builder", "Build yours"], ["consult", "Consultation"]];

export const Footer = () => {
  const goTo = useGoTo();
  return (
  <footer data-testid="site-footer" className="grain relative overflow-hidden bg-[#EDE5D8] pt-24 text-[#5C554C]">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="h-16 w-auto" />
          <p className="font-display mt-6 max-w-sm text-2xl font-bold text-[#2B2620]">Smart modular homes, delivered Australia-wide.</p>
          <div className="mt-8 flex gap-3">
            {CONTACT.socials.map((s) => {
              const Icon = ICONS[s.id];
              return <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} data-testid={`footer-social-${s.id}`} className="rounded-full border border-[#2B2620]/15 p-3 transition-colors hover:border-[#B0602A] hover:text-[#9A5220]"><Icon className="h-4 w-4" /></a>;
            })}
          </div>
        </div>
        <div className="md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6E665C]">Site</p>
          <ul className="mt-5 space-y-3">{SITE.map(([id, l]) => <li key={id}><button data-testid={`footer-link-${id}`} onClick={() => goTo(id)} className="hover:text-[#2B2620]">{l}</button></li>)}</ul>
        </div>
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6E665C]">Contact</p>
          <ul className="mt-5 space-y-3">
            <li><a href={CONTACT.phoneHref} className="text-lg font-semibold text-[#2B2620] hover:text-[#9A5220]" data-testid="footer-phone">{CONTACT.phone}</a> <span className="text-sm">· {CONTACT.phoneNote}</span></li>
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-[#2B2620]" data-testid="footer-email">{CONTACT.email}</a></li>
            <li>{CONTACT.hours}</li>
            <li>Servicing {CONTACT.coverage}</li>
          </ul>
        </div>
      </div>
      <div className="font-display mt-20 select-none text-[24vw] font-extrabold leading-[0.8] tracking-tighter text-[#2B2620]/[0.06] md:text-[19vw]" aria-hidden="true">CUBE</div>
      <div className="flex flex-col gap-4 border-t border-[#2B2620]/10 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {CONTACT.company}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link to="/admin" data-testid="footer-admin-link" className="hover:text-[#2B2620]">Admin</Link>
          <button onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0))} data-testid="footer-back-to-top" className="flex items-center gap-2 hover:text-[#2B2620]">Back to top <ArrowUp className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </div>
  </footer>
  );
};
