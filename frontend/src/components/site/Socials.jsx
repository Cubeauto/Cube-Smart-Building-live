import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { CONTACT } from "../../lib/content";

// Each network's own colour, used for the footer icons.
const BRAND = {
  facebook: "bg-[#1877F2]", linkedin: "bg-[#0A66C2]", youtube: "bg-[#FF0000]", google: "bg-white",
  instagram: "bg-[linear-gradient(45deg,#F58529,#DD2A7B_50%,#8134AF_80%,#515BD4)]",
};

const GoogleG = ({ className, colour }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill={colour ? "#4285F4" : "currentColor"} d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.300-2.100 3.500-5.200 3.500-8.800z" />
    <path fill={colour ? "#34A853" : "currentColor"} d="M12 24c3.200 0 6-1.100 8-2.900l-3.900-3c-1.100.700-2.500 1.200-4.100 1.200-3.100 0-5.800-2.100-6.700-5H1.300v3.100A12 12 0 0 0 12 24z" />
    <path fill={colour ? "#FBBC05" : "currentColor"} d="M5.300 14.300a7.200 7.200 0 0 1 0-4.600V6.600H1.300a12 12 0 0 0 0 10.800l4-3.100z" />
    <path fill={colour ? "#EA4335" : "currentColor"} d="M12 4.800c1.800 0 3.300.600 4.600 1.800L20 3.100A12 12 0 0 0 1.300 6.600l4 3.100c.900-2.800 3.600-4.900 6.700-4.900z" />
  </svg>
);

const ICONS = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube, google: GoogleG };

export const Socials = ({ prefix, dark = false, brand = false, className = "" }) => {
  const links = [...CONTACT.socials.map((s) => ({ ...s, label: `Cube Automation on ${s.label}` })),
    { id: "google", label: "Cube Smart Building on Google: business page and reviews", href: CONTACT.reviewsHref }];
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} data-testid={`${prefix}-socials`}>
      {links.map((s) => {
        const Icon = ICONS[s.id];
        return (
          <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.id === "google" ? "Google business page and reviews" : undefined} data-testid={`${prefix}-social-${s.id}`}
            className={brand ? `rounded-full p-2 text-white transition-transform duration-300 hover:-translate-y-0.5 hover:scale-110 ${BRAND[s.id]}`
              : `rounded-full border p-2.5 transition-colors hover:border-[#F26A1B] hover:text-[#F26A1B] ${dark ? "border-white/15" : "border-[#DADADA] text-[#111111]"}`}>
            <Icon className={brand ? "h-5 w-5" : "h-4 w-4"} {...(s.id === "google" ? { colour: brand } : {})} />
          </a>
        );
      })}
    </div>
  );
};
