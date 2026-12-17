import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT } from "../../lib/content";
import { useGoTo } from "../../lib/api";

const LINKS = [
  ["homes", "Homes"], ["smart", "Smart Systems"], ["process", "Process"], ["builder", "Build Yours"], ["consult", "Consultation"],
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const goTo = useGoTo();
  const go = (id) => { setOpen(false); goTo(id); };

  return (
    <header data-testid="site-nav" className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${scrolled ? "bg-[#FAF7F2]/85 backdrop-blur-xl border-[#2B2620]/10" : "bg-transparent border-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link to="/" data-testid="nav-brand-logo" aria-label="Cube Smart Building home"><Logo /></Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map(([id, label]) => (
            <button key={id} data-testid={`nav-link-${id}`} onClick={() => go(id)} className="nav-link font-mono text-xs uppercase tracking-[0.18em] text-[#5C554C] hover:text-[#2B2620]">
              {label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={CONTACT.phoneHref} data-testid="nav-call-link" className="hidden items-center gap-2 font-mono text-xs text-[#5C554C] hover:text-[#2B2620] md:flex">
            <Phone className="h-3.5 w-3.5 text-[#B0602A]" /> {CONTACT.phone}
          </a>
          <button data-testid="nav-cta-build" onClick={() => go("builder")} className="btn-primary hidden sm:inline-flex">Design your Cube</button>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} className="rounded-full border border-[#2B2620]/15 p-2.5 text-[#2B2620] lg:hidden" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div data-testid="nav-mobile-menu" className="border-t border-[#2B2620]/10 bg-[#FAF7F2]/95 px-5 pb-8 pt-4 backdrop-blur-xl lg:hidden">
          {LINKS.map(([id, label], i) => (
            <button key={id} data-testid={`nav-mobile-link-${id}`} onClick={() => go(id)} className="flex w-full items-baseline gap-4 border-b border-[#2B2620]/10 py-4 text-left text-2xl font-display font-semibold text-[#2B2620]">
              <span className="font-mono text-xs text-[#9A5220]">0{i + 1}</span>{label}
            </button>
          ))}
          <a href={CONTACT.phoneHref} className="mt-6 flex items-center gap-2 font-mono text-sm text-[#B0602A]"><Phone className="h-4 w-4" /> {CONTACT.phone} · {CONTACT.phoneNote}</a>
        </div>
      )}
    </header>
  );
};
