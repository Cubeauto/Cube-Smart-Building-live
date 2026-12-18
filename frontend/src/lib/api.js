import axios from "axios";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = BACKEND_URL ? `${BACKEND_URL}/api` : null;

export async function submitEnquiry(payload) {
  if (!API) throw new Error("The enquiry service is unavailable right now.");
  try {
    const res = await axios.post(`${API}/enquiries`, payload);
    return res.data;
  } catch (e) {
    const detail = e?.response?.data?.detail;
    const msg = Array.isArray(detail) ? "Please check your details and try again." : detail;
    throw new Error(msg || "Something went wrong. Please call us on 1300 991 272.");
  }
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: "smooth" });
}

// Scrolls to a home-page section, navigating back to the home page first when needed.
export function useGoTo() {
  const navigate = useNavigate();
  return (id) => {
    if (id.startsWith("/")) return navigate(id);
    return document.getElementById(id) ? scrollToId(id) : navigate(`/#${id}`);
  };
}
