import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HOMES } from "../../lib/content";
import { Eyebrow } from "./Reveal";

export const HomesTeaser = () => (
  <section data-testid="homes-teaser" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-16 text-[#111111]">
    <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
      <Eyebrow light>Modular homes</Eyebrow>
      <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">Building new? Start with a Cube home.</h2>
      <p className="mx-auto mt-4 max-w-2xl text-[#5F6368] md:text-lg">A different way to build: 95% of each home is made in the factory, leaving just 5% of the work for your site.</p>
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {HOMES.map((h) => (
          <Link key={h.id} to={`/homes/${h.id}`} data-testid={`homes-teaser-${h.id}`} className="group text-left">
            <div className="aspect-[16/10] overflow-hidden rounded-[18px] bg-[#EDEDED]">
              <img src={h.image} alt={`${h.name} modular home`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
            </div>
            <p className="font-display mt-3 text-lg font-bold group-hover:text-[#F26A1B]">{h.name}</p>
            <p className="text-sm text-[#5F6368]">{h.storeys === "single" ? "Single" : "Double"} storey · {h.area} · {h.beds} bed</p>
          </Link>
        ))}
      </div>
      <Link to="/modular-homes" data-testid="homes-teaser-all-link" className="btn-ghost mt-10 inline-flex">See all modular homes <ArrowRight className="h-4 w-4" /></Link>
    </div>
  </section>
);
