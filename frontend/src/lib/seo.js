import { useEffect } from "react";

export const DEFAULT_TITLE = "Smart Building Systems and Modular Homes Australia-Wide | Cube Smart Building";
export const DEFAULT_DESC = "Home automation, security, networking, solar and battery designed and installed as one smart building system, for new modular homes and existing homes. Cube Smart Building services Australia-wide.";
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

// Sets this page's title, description, search phrases, address and structured data; restores the site defaults when the page closes.
export function useSeo({ title, description, keywords = "", jsonLd }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";
  useEffect(() => {
    if (!title) return undefined;
    const apply = (t, d, k) => {
      const url = window.location.origin + (window.location.pathname.replace(/\/+$/, "") || "/");
      document.title = t;
      setMeta("name", "description", d);
      setMeta("name", "keywords", k ? `${k}, ${BASE_KEYWORDS}` : BASE_KEYWORDS);
      setMeta("property", "og:title", t);
      setMeta("property", "og:description", d);
      setMeta("property", "og:url", url);
      setMeta("name", "twitter:title", t);
      setMeta("name", "twitter:description", d);
      setCanonical(url);
    };
    apply(title, description || DEFAULT_DESC, keywords);
    let script = null;
    if (ld) {
      script = Object.assign(document.createElement("script"), { type: "application/ld+json", textContent: ld });
      document.head.appendChild(script);
    }
    return () => { apply(DEFAULT_TITLE, DEFAULT_DESC, ""); script?.remove(); };
  }, [title, description, keywords, ld]);
}
