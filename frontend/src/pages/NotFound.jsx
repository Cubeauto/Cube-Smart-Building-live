import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { PageCTA } from "../components/site/PageCTA";

const LINKS = [["/", "Home"], ["/modular-homes", "Modular homes"], ["/services/automation", "Automation"], ["/services/security", "Security"], ["/services/networking", "Networking"], ["/services/energy", "Energy"], ["/portfolio", "Portfolio"]];

export default function NotFoundPage() {
  useSeo({ title: "Page not found | Cube Smart Building", description: "This page does not exist or has moved." });
  useEffect(() => {
    window.scrollTo(0, 0);
    const robots = document.head.querySelector('meta[name="robots"]');
    const before = robots?.getAttribute("content");
    robots?.setAttribute("content", "noindex");
    return () => { if (before) robots.setAttribute("content", before); };
  }, []);
  return (
    <main data-testid="not-found-page" className="bg-[#FAFAF8] text-[#111111]">
      <Nav />
      <section className="mx-auto max-w-3xl px-5 pb-20 pt-44 text-center sm:px-8">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">We can't find that page.</h1>
        <p className="mt-5 text-lg text-[#5F6368]">It may have moved. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {LINKS.map(([to, label]) => <Link key={to} to={to} className="rounded-full border border-[#DADADA] bg-white px-4 py-2 text-sm font-medium hover:border-[#F26A1B]">{label}</Link>)}
        </div>
      </section>
      <PageCTA title="Looking for something specific?" />
      <Footer />
    </main>
  );
}
