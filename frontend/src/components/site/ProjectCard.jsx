import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Quote } from "lucide-react";
import { photoUrl, hasReview } from "../../lib/portfolio";

export const ProjectCard = ({ p, dark = false }) => (
  <Link to={`/portfolio/${p.id}`} data-testid={`portfolio-card-${p.id}`}
    className={`group flex h-full flex-col overflow-hidden rounded-[22px] border text-left transition-shadow hover:shadow-[0_20px_50px_-25px_rgba(0,0,0,0.35)] ${dark ? "border-white/10 bg-[#242424]" : "border-[#EDEDED] bg-white"}`}>
    <div className="aspect-[4/3] overflow-hidden bg-[#EDEDED]">
      <img src={photoUrl(p.photos?.[0])} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
    <div className="flex flex-1 flex-col p-6">
      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#F26A1B]">{p.category}</span>
      <h3 className={`font-display mt-2 text-xl font-bold ${dark ? "text-white" : "text-[#111111]"}`}>{p.title}</h3>
      {p.location && <p className={`mt-1 flex items-center gap-1.5 text-sm ${dark ? "text-zinc-300" : "text-[#5F6368]"}`}><MapPin className="h-3.5 w-3.5" />{p.location}</p>}
      {hasReview(p)
        ? <p data-testid={`portfolio-card-review-${p.id}`} className={`mt-3 flex gap-2 text-sm italic ${dark ? "text-zinc-300" : "text-[#5F6368]"}`}><Quote className="h-4 w-4 shrink-0 text-[#F26A1B]" /><span className="line-clamp-2">{p.review.quote}</span></p>
        : <p className={`mt-3 line-clamp-2 text-sm ${dark ? "text-zinc-300" : "text-[#5F6368]"}`}>{p.summary}</p>}
      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-[#F26A1B]">View project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
    </div>
  </Link>
);
