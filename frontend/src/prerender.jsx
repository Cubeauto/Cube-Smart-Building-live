// Build-time only (see scripts/prerender.js): turns each public page into plain HTML, so search engines and AI
// assistants that do not run JavaScript can still read it. Not part of the browser bundle.
import { renderToString } from "react-dom/server";
import { StaticRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomePage from "@/pages/Home";
import HomeDetailPage from "@/pages/HomeDetail";
import PortfolioPage from "@/pages/Portfolio";
import ModularHomesPage from "@/pages/ModularHomes";
import ServicePage from "@/pages/Service";
import SmartCityPage from "@/pages/SmartCity";
import BlogPage from "@/pages/Blog";
import GuidePage, { GuidesPage } from "@/pages/Guides";
import { PrivacyPage, TermsPage } from "@/pages/Legal";
import { HOMES } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { GUIDES, CITIES } from "@/lib/guides";
import { SMART_CITIES } from "@/lib/smartCities";
import { takeSeo } from "@/lib/seo";

export { SITE_URL } from "@/lib/seo";

export const PATHS = [
  "/", "/modular-homes", "/portfolio", "/blog", "/guides", "/privacy", "/terms",
  ...SERVICES.map((s) => `/services/${s.id}`),
  ...SMART_CITIES.map((c) => `/smart-home/${c.id}`),
  ...HOMES.map((h) => `/homes/${h.id}`),
  ...[...GUIDES, ...CITIES].map((g) => `/guides/${g.id}`),
];

export function render(url) {
  takeSeo();
  const html = renderToString(
    <QueryClientProvider client={new QueryClient()}>
      <StaticRouter location={url}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/modular-homes" element={<ModularHomesPage />} />
          <Route path="/homes/:id" element={<HomeDetailPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/services/:id" element={<ServicePage />} />
          <Route path="/smart-home/:id" element={<SmartCityPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:id" element={<GuidePage />} />
        </Routes>
      </StaticRouter>
    </QueryClientProvider>,
  );
  return { html, seo: takeSeo() };
}
