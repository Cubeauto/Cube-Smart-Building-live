import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useProjects } from "../../lib/portfolio";
import { ProjectCard } from "./ProjectCard";

export const ProjectsStrip = () => {
  const { items } = useProjects("?homepage=true");
  if (!items.length) return null;
  return (
    <section id="projects" data-testid="projects-strip" className="grain relative bg-[#1A1A1A] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A1B]">Recent projects</p>
            <h2 className="font-display mt-5 max-w-3xl text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">Real Cube work, <span className="text-[#F26A1B]">installed and running.</span></h2>
          </div>
          <Link to="/portfolio" data-testid="projects-strip-all-link" className="btn-ghost self-start lg:self-auto">See the full portfolio <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.slice(0, 3).map((p) => <ProjectCard key={p.id} p={p} dark />)}
        </div>
      </div>
    </section>
  );
};
