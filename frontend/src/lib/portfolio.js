import { useEffect, useState } from "react";
import axios from "axios";
import { API } from "./api";

export const CATEGORIES = ["Smart Home", "Smart Lighting", "Security", "Access Control", "EV Charger", "Energy", "Building Management"];

// Seeded photos live in /public/portfolio; uploaded photos are served by the backend (/api/portfolio/files/...).
export const photoUrl = (src = "") =>
  src.startsWith("/api/") ? `${process.env.REACT_APP_BACKEND_URL ?? ""}${src}` : `${process.env.PUBLIC_URL || ""}${src}`;

export const hasReview = (p) => Boolean(p?.review?.quote?.trim());

export function useProjects(query = "") {
  const [state, setState] = useState({ loading: true, items: [] });
  useEffect(() => {
    let live = true;
    if (!API) { setState({ loading: false, items: [] }); return undefined; }
    axios.get(`${API}/projects${query}`)
      .then((r) => live && setState({ loading: false, items: Array.isArray(r.data) ? r.data : [] }))
      .catch(() => live && setState({ loading: false, items: [] }));
    return () => { live = false; };
  }, [query]);
  return state;
}
