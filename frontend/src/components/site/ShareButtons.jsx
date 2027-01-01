import { useState } from "react";
import { Facebook, Link2, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { SITE_URL } from "../../lib/seo";

// Shares the backend preview URL so WhatsApp/Facebook can read the page's photo and title.
// direct: the page is built into the site (an article in lib/articles.js), so its own address already carries them.
export const ShareButtons = ({ p, kind = "portfolio", direct = false }) => {
  const [copied, setCopied] = useState(false);
  const url = direct ? `${SITE_URL}/${kind}/${encodeURIComponent(p.id)}` : `${process.env.REACT_APP_BACKEND_URL || (typeof window === "undefined" ? SITE_URL : window.location.origin)}/api/share/${kind}/${encodeURIComponent(p.id)}`;
  const text = `${p.title} by Cube Smart Building`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); toast.success("Link copied"); } catch { toast.error("Could not copy the link"); }
  };
  const cls = "inline-flex items-center gap-2 rounded-full border border-[#EDEDED] bg-white px-4 py-2 text-sm font-medium text-[#111111] transition-colors hover:border-[#F26A1B]";
  return (
    <div className="mt-8 flex flex-wrap items-center gap-2" data-testid={`${kind === "blog" ? "blog" : "project"}-share`}>
      <span className="mr-1 text-sm text-[#5F6368]">Share:</span>
      <a data-testid="share-whatsapp" className={cls} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}><MessageCircle className="h-4 w-4 text-[#F26A1B]" /> WhatsApp</a>
      <a data-testid="share-facebook" className={cls} target="_blank" rel="noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}><Facebook className="h-4 w-4 text-[#F26A1B]" /> Facebook</a>
      <button data-testid="share-copy" className={cls} onClick={copy}><Link2 className="h-4 w-4 text-[#F26A1B]" /> {copied ? "Copied" : "Copy link"}</button>
    </div>
  );
};
