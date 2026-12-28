import { useEffect } from "react";

// The one address search engines should list, even when the site is opened from a preview or backup address.
export const SITE_URL = "https://www.cubesmartbuilding.com.au";
// Points page data at the business described in public/index.html.
export const BUSINESS_REF = { "@type": "HomeAndConstructionBusiness", "@id": `${SITE_URL}/#business`, name: "Cube Smart Building Group Pty Ltd" };

export const DEFAULT_TITLE = "Smart Homes and Modular Homes Australia | Cube Smart Building";
export const DEFAULT_DESC = "Smart home automation, security, networking, solar and battery, designed and installed as one system for new modular homes and existing homes, Australia-wide.";
// Site-wide search phrases. Each page adds its own in front of these.
export const BASE_KEYWORDS = "Cube Smart Building, smart building Australia, smart home Australia, modular homes Australia, home automation Australia, home security Australia, home networking Australia, solar and battery Australia, Australia-wide";

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
};
const setCanonical = (href) => {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) { el = Object.assign(document.createElement("link"), { rel: "canonical" }); document.head.appendChild(el); }
  el.setAttribute("href", href);
};

// Effects do not run while pages are prerendered, so useSeo leaves its values here for scripts/prerender.js.
let captured = null;
export const takeSeo = () => { const s = captured; captured = null; return s; };
const allKeywords = (k) => (k ? `${k}, ${BASE_KEYWORDS}` : BASE_KEYWORDS);

// Sets this page's title, description, search phrases, address and structured data; restores the site defaults when the page closes.
export function useSeo({ title, description, keywords = "", jsonLd }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";
  if (typeof window === "undefined" && title) captured = { title, description: description || DEFAULT_DESC, keywords: allKeywords(keywords), jsonLd };
  useEffect(() => {
    if (!title) return undefined;
    const apply = (t, d, k) => {
      const url = SITE_URL + (window.location.pathname.replace(/\/+$/, "") || "/");
      document.title = t;
      setMeta("name", "description", d);
      setMeta("name", "keywords", allKeywords(k));
      setMeta("property", "og:title", t);
      setMeta("property", "og:description", d);
      setMeta("property", "og:url", url);
      setMeta("name", "twitter:title", t);
      setMeta("name", "twitter:description", d);
      setCanonical(url);
    };
    apply(title, description || DEFAULT_DESC, keywords);
    document.head.querySelector("script[data-page-ld]")?.remove(); // the prerendered copy
    let script = null;
    if (ld) {
      script = Object.assign(document.createElement("script"), { type: "application/ld+json", textContent: ld });
      document.head.appendChild(script);
    }
    return () => { apply(DEFAULT_TITLE, DEFAULT_DESC, ""); script?.remove(); };
  }, [title, description, keywords, ld]);
}
