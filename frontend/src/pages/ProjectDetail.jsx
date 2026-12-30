import { useEffect, useState } from "react";
import { useSeo } from "../lib/seo";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Loader2, MapPin, Quote } from "lucide-react";
import { API } from "../lib/api";
import { serverData } from "../lib/serverData";
import { photoUrl, hasReview, useProjects } from "../lib/portfolio";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { ProjectCard } from "../components/site/ProjectCard";
import { PageCTA } from "../components/site/PageCTA";
import { BeforeAfter } from "../components/site/BeforeAfter";
import { ShareButtons } from "../components/site/ShareButtons";

const ease = [0.22, 1, 0.36, 1];

const Gallery = ({ p }) => {
  const [i, setI] = useState(0);
  const photos = p.photos?.length ? p.photos : [""];
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#1A1A1A]">
        {photos.map((src, n) => (
          <img key={src + n} src={photoUrl(src)} alt={`${p.title} photo ${n + 1}`} data-testid={n === i ? "project-main-photo" : undefined}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${n === i ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      {photos.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1" data-testid="project-thumbnails">
          {photos.map((src, n) => (
            <button key={src + n} data-testid={`project-thumb-${n}`} onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${n === i ? "border-[#F26A1B]" : "border-transparent opacity-70 hover:opacity-100"}`}>
              <img src={photoUrl(src)} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Body = ({ p }) => (
  <section className="relative overflow-hidden bg-[#FAFAF8] pb-20 pt-36 text-[#111111] lg:pt-44">
    <div className="blueprint absolute inset-0 opacity-60" />
    <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Link to="/portfolio" data-testid="project-back-link" className="inline-flex items-center gap-2 text-sm font-medium text-[#5F6368] hover:text-[#111111]"><ArrowLeft className="h-4 w-4" /> All projects</Link>
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <motion.div className="min-w-0 lg:col-span-7" initial={{ opacity: 0.3, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          <Gallery p={p} />
          {p.before_photo && p.after_photo && (
            <div className="mt-12">
              <h2 className="font-display text-2xl font-bold">Before and after</h2>
              <p className="mt-1 text-sm text-[#5F6368]">Drag the handle to compare.</p>
              <div className="mt-4"><BeforeAfter before={p.before_photo} after={p.after_photo} title={p.title} /></div>
            </div>
          )}
        </motion.div>
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A1B]">{p.category}</p>
          <h1 data-testid="project-title" className="font-display mt-4 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl">{p.title}</h1>
          {p.location && <p className="mt-3 flex items-center gap-2 text-[#5F6368]"><MapPin className="h-4 w-4 text-[#F26A1B]" />{p.location}</p>}
          <p data-testid="project-summary" className="mt-6 text-base text-[#5F6368] md:text-lg">{p.summary}</p>
          {p.systems?.length > 0 && (
            <div className="mt-10" data-testid="project-systems">
              <h2 className="font-display text-xl font-bold">Systems installed</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {p.systems.map((s) => <li key={s} className="flex items-start gap-2 rounded-xl border border-[#EDEDED] bg-white px-4 py-3 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A1B]" />{s}</li>)}
              </ul>
            </div>
          )}
          {hasReview(p) && (
            <figure data-testid="project-review" className="mt-10 rounded-[22px] bg-[#1A1A1A] p-7 text-white">
              <Quote className="h-6 w-6 text-[#F26A1B]" />
              <blockquote className="mt-3 text-lg">{p.review.quote}</blockquote>
              {p.review.name && <figcaption className="mt-4 text-sm text-zinc-300">— {p.review.name}</figcaption>}
            </figure>
          )}
          <ShareButtons p={p} />
        </div>
      </div>
    </div>
  </section>
);

const More = ({ id }) => {
  const { items } = useProjects();
  const others = items.filter((x) => x.id !== id).slice(0, 3);
  if (!others.length) return null;
  return (
    <section className="bg-[#FAFAF8] pb-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <h2 className="font-display text-2xl font-bold text-[#111111]">More projects</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{others.map((x) => <ProjectCard key={x.id} p={x} />)}</div>
      </div>
    </section>
  );
};

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [state, setState] = useState(() => { const p = serverData(`/api/projects/${id}`) ?? null; return { loading: !p, p }; });
  useEffect(() => {
    let live = true;
    window.scrollTo(0, 0);
    window.__lenis?.scrollTo(0, { immediate: true });
    const ready = serverData(`/api/projects/${id}`) ?? null;
    setState({ loading: !ready, p: ready });
    axios.get(`${API}/projects/${id}`).then((r) => live && setState({ loading: false, p: r.data }))
      .catch(() => live && setState({ loading: false, p: ready }));
    return () => { live = false; };
  }, [id]);
  useSeo({ title: state.p ? `${state.p.title} | Cube Smart Building` : "", description: state.p ? (state.p.summary || "").slice(0, 160) : "", keywords: state.p ? [state.p.title, state.p.category, ...(state.p.systems ?? [])].filter(Boolean).join(", ") : "" });
  return (
    <main data-testid="project-detail-page" className="bg-[#FAFAF8]">
      <SmoothScroll />
      <Nav />
      {state.loading && <div className="flex justify-center pb-32 pt-48"><Loader2 className="h-6 w-6 animate-spin text-[#F26A1B]" /></div>}
      {!state.loading && !state.p && (
        <div data-testid="project-not-found" className="mx-auto max-w-xl px-5 pb-32 pt-48 text-center">
          <p className="font-display text-3xl font-bold text-[#111111]">Project not found</p>
          <Link to="/portfolio" className="btn-primary mt-8 inline-flex">See all projects</Link>
        </div>
      )}
      {state.p && <><Body p={state.p} /><More id={id} /></>}
      <PageCTA title="Want a project like this?" about={state.p?.title ?? ""} type="upgrade" />
      <Footer />
    </main>
  );
}
