import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { Socials } from "./Socials";
import { CONTACT } from "../../lib/content";
import { useGoTo } from "../../lib/api";

const LINKS = [
  ["top", "Home"], ["/modular-homes", "Modular Homes"], ["/services/automation", "Automation"], ["/services/security", "Security"],
  ["/services/networking", "Networking"], ["/services/energy", "Energy"], ["/blog", "Blog"], ["consult", "Contact"],
];

// Pages are real links so search engines can follow them; sections of the home page stay as buttons.
const NavItem = ({ id, go, children, ...rest }) => (id.startsWith("/")
  ? <Link to={id} onClick={() => go(null)} {...rest}>{children}</Link>
  : <button onClick={() => go(id)} {...rest}>{children}</button>);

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
  const go = (id) => { setOpen(false); if (id) goTo(id); };

  return (
    <header data-testid="site-nav" className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${scrolled ? "border-white/10" : "border-transparent"} bg-[#1A1A1A]`}>
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link to="/" data-testid="nav-brand-logo" aria-label="Cube Smart Building home"><Logo /></Link>
        <nav className="hidden items-center gap-7 whitespace-nowrap xl:flex">
          {LINKS.map(([id, label]) => (
            <NavItem key={id} id={id} go={go} data-testid={`nav-link-${id.split("/").pop()}`} className="nav-link font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 hover:text-white">
              {label}
            </NavItem>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={CONTACT.phoneHref} data-testid="nav-call-link" className="hidden items-center gap-2 font-mono text-xs text-zinc-300 hover:text-white md:flex">
            <Phone className="h-3.5 w-3.5 text-[#F26A1B]" /> {CONTACT.phone}
          </a>
          <button data-testid="nav-cta-build" onClick={() => go("builder")} className="btn-primary hidden sm:inline-flex">Design your Cube</button>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} className="rounded-full border border-white/15 p-2.5 text-white xl:hidden" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div data-testid="nav-mobile-menu" className="border-t border-white/10 bg-[#1A1A1A]/95 px-5 pb-8 pt-4 backdrop-blur-xl xl:hidden">
          {LINKS.map(([id, label], i) => (
            <NavItem key={id} id={id} go={go} data-testid={`nav-mobile-link-${id.split("/").pop()}`} className="flex w-full items-baseline gap-4 border-b border-white/10 py-4 text-left text-2xl font-display font-semibold text-white">
              <span className="font-mono text-xs text-[#F26A1B]">0{i + 1}</span>{label}
            </NavItem>
          ))}
          <a href={CONTACT.phoneHref} className="mt-6 flex items-center gap-2 font-mono text-sm text-[#F26A1B]"><Phone className="h-4 w-4" /> {CONTACT.phone}</a>
          <Socials prefix="nav-mobile" dark className="mt-6 text-zinc-300" />
        </div>
      )}
    </header>
  );
};
