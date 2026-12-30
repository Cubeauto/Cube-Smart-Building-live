import axios from "axios";
import { useNavigate } from "react-router-dom";

// Empty on the public site: frontend/server.js passes /api requests on to the backend.
export const BACKEND_URL = process.env.REACT_APP_BACKEND_URL ?? "";
export const API = `${BACKEND_URL}/api`;

export async function submitEnquiry(payload) {
  try {
    const res = await axios.post(`${API}/enquiries`, payload);
    return res.data;
  } catch (e) {
    const detail = e?.response?.data?.detail;
    const msg = Array.isArray(detail) ? "Please check your details and try again." : detail;
    throw new Error(msg || "Something went wrong. Please call us on 1300 991 272.");
  }
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: "smooth" });
}

// Goes to a section and stays on it while content above it is still loading (recent projects, blog articles).
// Stops as soon as the visitor scrolls, taps or types, or after 15 seconds.
export function landOnId(id, delay = 0) {
  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
  const observer = new ResizeObserver(() => {
    window.__lenis?.resize();
    scrollToId(id);
  });
  const stop = () => {
    clearTimeout(start);
    clearTimeout(end);
    observer.disconnect();
    inputs.forEach((name) => window.removeEventListener(name, stop));
  };
  const start = setTimeout(() => observer.observe(document.body), delay);
  const end = setTimeout(stop, 15000);
  inputs.forEach((name) => window.addEventListener(name, stop, { passive: true }));
  return stop;
}

// Address of the contact form, noting what the visitor was looking at. type is an id from Enquiry's TYPES.
export function enquiryPath(about = "", type = "") {
  const query = new URLSearchParams({ ...(about && { project: about }), ...(type && { type }) }).toString();
  return `/${query && `?${query}`}#consult`;
}

// At least 8 digits, with spaces, brackets, + and - allowed.
export const PHONE_RULE = { type: "tel", maxLength: 30, pattern: "[ +\\(\\)\\-]*([0-9][ +\\(\\)\\-]*){8,15}", title: "Please enter a full phone number, including the area code" };

// Scrolls to a home-page section, navigating back to the home page first when needed.
export function useGoTo() {
  const navigate = useNavigate();
  return (id) => {
    if (id.startsWith("/")) return navigate(id);
    return document.getElementById(id) ? landOnId(id) : navigate(`/#${id}`);
  };
}
