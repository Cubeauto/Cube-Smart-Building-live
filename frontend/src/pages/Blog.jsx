import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { API } from "../lib/api";
import { serverData } from "../lib/serverData";
import { photoUrl } from "../lib/portfolio";
import { withFileArticles } from "../lib/articles";
import { useSeo } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { PageCTA } from "../components/site/PageCTA";
import { Eyebrow } from "../components/site/Reveal";

export const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Brisbane" }) : "");

export const PostCard = ({ p, large = false }) => (
  <Link to={`/blog/${p.id}`} data-testid={`blog-card-${p.id}`} className={`group block ${large ? "md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-2 lg:gap-10" : ""}`}>
    <div className={`overflow-hidden rounded-[24px] bg-[#EDEDED] ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
      {p.cover && <img src={photoUrl(p.cover)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />}
    </div>
    <div className={large ? "mt-5 lg:mt-0 lg:self-center" : "mt-4"}>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5F6368]">{formatDate(p.published_at)}</p>
      <h2 className={`font-display mt-2 font-bold leading-tight text-[#111111] group-hover:text-[#F26A1B] ${large ? "text-3xl sm:text-4xl" : "text-xl"}`}>{p.title}</h2>
      <p className="mt-2 text-sm text-[#5F6368] sm:text-base">{p.excerpt}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#111111]">Read article <ArrowUpRight className="h-4 w-4 text-[#F26A1B]" /></span>
    </div>
  </Link>
);

export default function BlogPage() {
  const [state, setState] = useState(() => { const items = withFileArticles(serverData("/api/blog") ?? []); return { loading: !items.length, items }; });
  useSeo({
    title: "Smart Home and Modular Building Blog | Cube Smart Building",
    keywords: "smart home blog Australia, modular home guides, home automation tips, home security advice, solar battery guide Australia",
    description: "Plain-English guides to modular homes, ABB-free@home automation, security, networking, solar and battery for homeowners and builders across Australia.",
  });
  useEffect(() => {
    window.scrollTo(0, 0);
    window.__lenis?.scrollTo(0, { immediate: true });
    axios.get(`${API}/blog`).then((r) => setState({ loading: false, items: withFileArticles(Array.isArray(r.data) ? r.data : []) }))
      .catch(() => setState((s) => ({ ...s, loading: false })));
  }, []);
  const { loading, items } = state;
  return (
    <main data-testid="blog-page" className="bg-[#FAFAF8]">
      <SmoothScroll />
      <Nav />
      <section className="relative overflow-hidden pb-14 pt-36 text-[#111111] lg:pt-44">
        <div className="blueprint absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>Blog</Eyebrow>
          <h1 data-testid="blog-heading" className="font-display mt-6 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">Smart building, <span className="text-[#F26A1B]">explained simply.</span></h1>
          <p className="mt-6 max-w-2xl text-base text-[#5F6368] md:text-lg">Guides on modular homes, automation, security, networking and energy for homeowners and builders across Australia.</p>
        </div>
      </section>
      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {loading && <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-[#F26A1B]" /></div>}
          {!loading && !items.length && <p data-testid="blog-empty" className="py-16 text-[#5F6368]">Our first articles are on the way. Check back soon.</p>}
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3" data-testid="blog-list">
            {items.map((p, i) => <PostCard key={p.id} p={p} large={i === 0} />)}
          </div>
        </div>
      </section>
      <PageCTA title="Planning a smart home?" />
      <Footer />
    </main>
  );
}
