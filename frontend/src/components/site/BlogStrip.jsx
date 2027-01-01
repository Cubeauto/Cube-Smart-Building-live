import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ArrowRight } from "lucide-react";
import { API } from "../../lib/api";
import { PostCard } from "../../pages/Blog";
import { withFileArticles } from "../../lib/articles";
import { Eyebrow } from "./Reveal";

// Latest three published articles, from the backend and from lib/articles.js. Hidden until at least one article is live.
export const BlogStrip = () => {
  const [items, setItems] = useState(() => withFileArticles().slice(0, 3));
  useEffect(() => {
    axios.get(`${API}/blog`).then((r) => setItems(withFileArticles(Array.isArray(r.data) ? r.data : []).slice(0, 3))).catch(() => {});
  }, []);
  if (!items.length) return null;
  return (
    <section id="blog" data-testid="blog-strip" className="border-t border-[#EDEDED] bg-[#FAFAF8] py-24 text-[#111111] lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <div>
            <Eyebrow light>From the blog</Eyebrow>
            <h2 className="font-display mt-5 max-w-3xl text-4xl font-extrabold leading-[1] tracking-tight sm:text-5xl">Smart building, <span className="text-[#F26A1B]">explained simply.</span></h2>
          </div>
          <Link to="/blog" data-testid="blog-strip-all-link" className="btn-ghost">Read all articles <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {items.map((p) => <PostCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
};
