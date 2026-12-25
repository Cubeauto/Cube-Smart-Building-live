import { Facebook, Instagram, Linkedin, Youtube, Star } from "lucide-react";
import { CONTACT } from "../../lib/content";

const ICONS = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube };

export const Socials = ({ prefix, dark = false, reviews = false, className = "" }) => (
  <div className={`flex flex-wrap items-center gap-2 ${className}`} data-testid={`${prefix}-socials`}>
    {CONTACT.socials.map((s) => {
      const Icon = ICONS[s.id];
      return (
        <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Cube Automation on ${s.label}`} data-testid={`${prefix}-social-${s.id}`}
          className={`rounded-full border p-2.5 transition-colors hover:border-[#F26A1B] hover:text-[#F26A1B] ${dark ? "border-white/15" : "border-[#DADADA] text-[#111111]"}`}><Icon className="h-4 w-4" /></a>
      );
    })}
    {reviews && (
      <a href={CONTACT.reviewsHref} target="_blank" rel="noopener noreferrer" data-testid={`${prefix}-google-reviews`}
        className={`ml-1 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:border-[#F26A1B] hover:text-[#F26A1B] ${dark ? "border-white/15 text-zinc-200" : "border-[#DADADA] text-[#111111]"}`}>
        <Star className="h-4 w-4 fill-[#F26A1B] text-[#F26A1B]" /> Read our Google reviews
      </a>
    )}
  </div>
);
