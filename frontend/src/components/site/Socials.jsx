import { Facebook, Instagram, Linkedin, Youtube, Star } from "lucide-react";
import { CONTACT } from "../../lib/content";

// Each network's own colour, used for the larger footer icons.
const BRAND = {
  facebook: "bg-[#1877F2]", linkedin: "bg-[#0A66C2]", youtube: "bg-[#FF0000]",
  instagram: "bg-[linear-gradient(45deg,#F58529,#DD2A7B_50%,#8134AF_80%,#515BD4)]",
};
const ICONS = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube };

export const Socials = ({ prefix, dark = false, reviews = false, brand = false, className = "" }) => (
  <div className={`flex flex-wrap items-center ${brand ? "gap-3" : "gap-2"} ${className}`} data-testid={`${prefix}-socials`}>
    {CONTACT.socials.map((s) => {
      const Icon = ICONS[s.id];
      return (
        <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Cube Automation on ${s.label}`} data-testid={`${prefix}-social-${s.id}`}
          className={brand ? `rounded-full p-3 text-white transition-transform duration-300 hover:-translate-y-0.5 hover:scale-110 ${BRAND[s.id]}`
            : `rounded-full border p-2.5 transition-colors hover:border-[#F26A1B] hover:text-[#F26A1B] ${dark ? "border-white/15" : "border-[#DADADA] text-[#111111]"}`}><Icon className={brand ? "h-6 w-6" : "h-4 w-4"} /></a>
      );
    })}
    {reviews && (
      <a href={CONTACT.reviewsHref} target="_blank" rel="noopener noreferrer" data-testid={`${prefix}-google-reviews`}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:border-[#F26A1B] hover:text-[#F26A1B] ${dark ? "border-white/15 text-zinc-200" : "border-[#DADADA] text-[#111111]"}`}>
        <Star className="h-4 w-4 fill-[#F26A1B] text-[#F26A1B]" /> Read our Google reviews
      </a>
    )}
  </div>
);
