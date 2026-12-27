import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const KEY = "cube-cookie-choice";
export const cookieChoice = () => localStorage.getItem(KEY);
// Applies the visitor's choice to the usage analytics script: nothing is recorded unless they accepted.
const apply = (choice) => {
  const ph = window.posthog;
  if (choice === "accepted") ph?.opt_in_capturing?.();
  else ph?.opt_out_capturing?.();
};

export const CookieBanner = () => {
  const { pathname } = useLocation();
  const [choice, setChoice] = useState(cookieChoice);
  useEffect(() => { apply(choice); }, [choice]);
  if (choice || /^\/(admin|sign-in|sign-up)/.test(pathname)) return null;
  const choose = (value) => { localStorage.setItem(KEY, value); setChoice(value); };
  return (
    <div role="dialog" aria-label="Cookies" data-testid="cookie-banner" className="fixed inset-x-3 bottom-20 z-[890] border border-white/10 bg-[#1A1A1A] p-4 text-white shadow-2xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md sm:p-5">
      <p className="font-display text-base font-bold">We use cookies</p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-300">Essential cookies keep the website and chat working. With your OK we also use analytics cookies to see how the site is used. Read our <Link to="/privacy#s6" data-testid="cookie-privacy-link" className="underline decoration-[#F26A1B] underline-offset-4">Privacy Policy</Link>.</p>
      <div className="mt-4 flex gap-2">
        <button type="button" data-testid="cookie-accept-button" onClick={() => choose("accepted")} className="flex-1 bg-[#F26A1B] px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#ff7d33]">Accept all</button>
        <button type="button" data-testid="cookie-decline-button" onClick={() => choose("declined")} className="flex-1 border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white">Essential only</button>
      </div>
    </div>
  );
};
