import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { cookieChoice } from "../components/site/CookieBanner";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, Loader2 } from "lucide-react";
import { API } from "../lib/api";
import { serverData } from "../lib/serverData";
import { photoUrl } from "../lib/portfolio";
import { fileArticle, withFileArticles } from "../lib/articles";
import { useSeo, BUSINESS_REF, SITE_URL } from "../lib/seo";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { ShareButtons } from "../components/site/ShareButtons";
import { PageCTA } from "../components/site/PageCTA";
import { formatDate, PostCard } from "./Blog";

const MD = {
  h2: (p) => <h2 className="font-display mt-12 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl" {...p} />,
  h3: (p) => <h3 className="font-display mt-8 text-xl font-bold text-[#111111]" {...p} />,
  p: (p) => <p className="mt-5 text-base leading-relaxed text-[#3C4043] md:text-lg" {...p} />,
  ul: (p) => <ul className="mt-5 list-disc space-y-2 pl-6 text-base text-[#3C4043] marker:text-[#F26A1B] md:text-lg" {...p} />,
  ol: (p) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-base text-[#3C4043] md:text-lg" {...p} />,
  a: (p) => <a className="font-semibold text-[#111111] underline decoration-[#F26A1B] underline-offset-4" {...p} />,
  strong: (p) => <strong className="font-semibold text-[#111111]" {...p} />,
};

const Related = ({ id }) => {
  const [items, setItems] = useState([]);
  useEffect(() => {
    let live = true;
    setItems(withFileArticles().filter((x) => x.id !== id).slice(0, 2));
    axios.get(`${API}/blog`).then((r) => live && setItems(withFileArticles(Array.isArray(r.data) ? r.data : []).filter((x) => x.id !== id).slice(0, 2))).catch(() => {});
    return () => { live = false; };
  }, [id]);
  if (!items.length) return null;
  return (
    <section data-testid="blog-related" className="border-t border-[#EDEDED] pb-20 pt-16 text-[#111111]">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Keep reading</h2>
        <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">{items.map((x) => <PostCard key={x.id} p={x} />)}</div>
      </div>
    </section>
  );
};

const articleLd = (p) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting", headline: p.title, description: p.meta_description || p.excerpt, datePublished: p.published_at,
      mainEntityOfPage: `${SITE_URL}/blog/${p.id}`,
      inLanguage: "en-AU", keywords: (p.keywords ?? []).join(", "),
      author: BUSINESS_REF,
      publisher: BUSINESS_REF,
    },
    ...(p.faq?.length ? [{ "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
  ],
});

const Article = ({ p }) => (
  <article data-testid="blog-article" className="pb-16 pt-36 text-[#111111] lg:pt-44">
    <div className="mx-auto max-w-3xl px-5 sm:px-8">
      <Link to="/blog" data-testid="blog-back-link" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#5F6368] hover:text-[#111111]"><ArrowLeft className="h-4 w-4" /> All articles</Link>
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-[#5F6368]" data-testid="blog-article-date">{formatDate(p.published_at)} · Cube Smart Building</p>
      <h1 data-testid="blog-article-title" className="font-display mt-4 text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">{p.title}</h1>
      {p.excerpt && <p className="mt-5 text-lg text-[#5F6368]">{p.excerpt}</p>}
    </div>
    {p.cover && (
      <div className="mx-auto mt-10 max-w-5xl px-5 sm:px-8">
        <img src={photoUrl(p.cover)} alt={p.title} className="aspect-[16/9] w-full rounded-[28px] object-cover" />
      </div>
    )}
    <div className="mx-auto max-w-3xl px-5 sm:px-8" data-testid="blog-article-body">
      <ReactMarkdown components={MD}>{p.body}</ReactMarkdown>
      {p.faq?.length > 0 && (
        <section data-testid="blog-article-faq" className="mt-14 rounded-[24px] border border-[#EDEDED] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Common questions</h2>
          <dl className="mt-4 divide-y divide-[#EDEDED]">
            {p.faq.map((f) => (
              <div key={f.q} className="py-4">
                <dt className="font-semibold text-[#111111]">{f.q}</dt>
                <dd className="mt-2 text-[#5F6368]">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      <ShareButtons p={p} kind="blog" direct={Boolean(fileArticle(p.id))} />
      <p className="mt-8 text-sm text-[#5F6368]">General information only. Rules, rebates and costs differ between states and change over time, so check what applies to your home.</p>
    </div>
  </article>
);

export default function BlogPostPage() {
  const { id } = useParams();
  const [state, setState] = useState(() => { const p = fileArticle(id) ?? serverData(`/api/blog/${id}`) ?? null; return { loading: !p, p }; });
  useEffect(() => {
    let live = true;
    window.scrollTo(0, 0);
    window.__lenis?.scrollTo(0, { immediate: true });
    // Articles kept in GitHub (lib/articles.js) are already in the page, so the backend is not asked for them.
    const file = fileArticle(id);
    if (file) { setState({ loading: false, p: file }); return () => { live = false; }; }
    const ready = serverData(`/api/blog/${id}`) ?? null;
    setState({ loading: !ready, p: ready });
    axios.get(`${API}/blog/${id}`).then((r) => {
      if (!live) return;
      setState({ loading: false, p: r.data });
      if (cookieChoice() !== "accepted") return;
      let visitor = localStorage.getItem("cube-visitor");
      if (!visitor) { visitor = crypto.randomUUID(); localStorage.setItem("cube-visitor", visitor); }
      axios.post(`${API}/blog/${id}/view`, { visitor }).catch(() => {});
    })
      .catch(() => live && setState({ loading: false, p: ready }));
    return () => { live = false; };
  }, [id]);
  const { loading, p } = state;
  useSeo({
    title: p ? `${p.meta_title || p.title} | Cube Smart Building` : "",
    description: p ? p.meta_description || p.excerpt : "",
    keywords: p ? (p.keywords ?? []).join(", ") : "",
    jsonLd: p ? articleLd(p) : null,
  });
  return (
    <main data-testid="blog-post-page" className="bg-[#FAFAF8]">
      <SmoothScroll />
      <Nav />
      {loading && <div className="flex justify-center pb-32 pt-48"><Loader2 className="h-6 w-6 animate-spin text-[#F26A1B]" /></div>}
      {!loading && !p && (
        <div data-testid="blog-not-found" className="mx-auto max-w-xl px-5 pb-32 pt-48 text-center">
          <p className="font-display text-3xl font-bold text-[#111111]">Article not found</p>
          <Link to="/blog" className="btn-primary mt-8 inline-flex">See all articles</Link>
        </div>
      )}
      {p && <Article p={p} />}
      {p && <Related id={p.id} />}
      <PageCTA title="Talk to us about your home" />
      <Footer />
    </main>
  );
}
