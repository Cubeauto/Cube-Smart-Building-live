import { useEffect, useState } from "react";
import axios from "axios";
import { serverData } from "./serverData";
import { API } from "./api";

export const CATEGORIES = ["Smart Home", "Smart Lighting", "Security", "Access Control", "EV Charger", "Energy", "Building Management"];

// The blog's stock covers are saved in the backend under their old hosting address. This site has its own copies.
const COVERS = {
  "8a20b5363033eed7": "hero-smart-modular-home", "cb3c0b72d73bcbf1": "apex-220-facade-timber-charcoal",
  a424eb9698cccaca: "monolith-120-living-area", "4e3d047faaa1cdcd": "apex-280-facade-timber-charcoal",
  "8a68d8c5feb987d4": "apex-220-living-area", b2564e33adbfc0e8: "monolith-120-alfresco",
};
export const ownPhotos = (text) => text.replace(/https:\/\/[a-z0-9.-]+\/jobs\/[a-z0-9-]+\/images\/([a-f0-9]{16})[a-f0-9]*\.jpeg/g, (all, id) => (COVERS[id] ? `/images/${COVERS[id]}.jpg` : all));

// Seeded photos live in /public/portfolio; uploaded photos are served by the backend (/api/portfolio/files/...).
export const photoUrl = (src = "") => {
  const url = ownPhotos(src);
  if (/^https?:/.test(url)) return url;
  return url.startsWith("/api/") ? `${process.env.REACT_APP_BACKEND_URL ?? ""}${url}` : `${process.env.PUBLIC_URL || ""}${url}`;
};

export const hasReview = (p) => Boolean(p?.review?.quote?.trim());

export function useProjects(query = "") {
  const [state, setState] = useState(() => { const items = serverData(`/api/projects${query}`); return { loading: !items, items: items ?? [] }; });
  useEffect(() => {
    let live = true;
    axios.get(`${API}/projects${query}`)
      .then((r) => live && setState({ loading: false, items: Array.isArray(r.data) ? r.data : [] }))
      .catch(() => live && setState((s) => ({ ...s, loading: false })));
    return () => { live = false; };
  }, [query]);
  return state;
}
