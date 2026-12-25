import { useEffect } from "react";

const DEFAULT_TITLE = "Smart Building Systems and Modular Homes Australia-Wide | Cube Smart Building";
const DEFAULT_DESC = "Home automation, security, networking, solar and battery designed and installed as one smart building system, for new modular homes and existing homes. Cube Smart Building services Australia-wide.";

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
};

// Sets this page's title, description and structured data; restores the site defaults when the page closes.
export function useSeo({ title, description, jsonLd }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";
  useEffect(() => {
    if (!title) return undefined;
    const apply = (t, d) => {
      document.title = t;
      setMeta("name", "description", d);
      setMeta("property", "og:title", t);
      setMeta("property", "og:description", d);
      setMeta("name", "twitter:title", t);
      setMeta("name", "twitter:description", d);
    };
    apply(title, description || DEFAULT_DESC);
    let script = null;
    if (ld) {
      script = Object.assign(document.createElement("script"), { type: "application/ld+json", textContent: ld });
      document.head.appendChild(script);
    }
    return () => { apply(DEFAULT_TITLE, DEFAULT_DESC); script?.remove(); };
  }, [title, description, ld]);
}
