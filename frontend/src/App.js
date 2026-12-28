import "@/App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { CookieBanner } from "@/components/site/CookieBanner";
import { ChatWidget } from "@/components/site/ChatWidget";
import HomePage from "@/pages/Home";
import HomeDetailPage from "@/pages/HomeDetail";
import PortfolioPage from "@/pages/Portfolio";
import ProjectDetailPage from "@/pages/ProjectDetail";
import ModularHomesPage from "@/pages/ModularHomes";
import ServicePage from "@/pages/Service";
import SmartHomePage from "@/pages/SmartHome";
import SmartCityPage from "@/pages/SmartCity";
import BlogPage from "@/pages/Blog";
import BlogPostPage from "@/pages/BlogPost";
import { PrivacyPage, TermsPage } from "@/pages/Legal";
import GuidePage, { GuidesPage } from "@/pages/Guides";
import NotFoundPage from "@/pages/NotFound";

// Staff pages load on demand, so visitors do not download the sign-in code.
const StaffPages = lazy(() => import("@/pages/Staff"));
const staff = <Suspense fallback={null}><StaffPages /></Suspense>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/modular-homes" element={<ModularHomesPage />} />
        <Route path="/homes/:id" element={<HomeDetailPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/:id" element={<ProjectDetailPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogPostPage />} />
        <Route path="/services/:id" element={<ServicePage />} />
        <Route path="/smart-home" element={<SmartHomePage />} />
        <Route path="/smart-home/:id" element={<SmartCityPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/guides" element={<GuidesPage />} />
        <Route path="/guides/:id" element={<GuidePage />} />
        <Route path="/about" element={<Navigate to="/#about" replace />} />
        <Route path="/container-homes" element={<Navigate to="/modular-homes" replace />} />
        <Route path="/metal-frame-homes" element={<Navigate to="/modular-homes" replace />} />
        <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
        <Route path="/admin" element={staff} />
        <Route path="/sign-in/*" element={staff} />
        <Route path="/sign-up/*" element={staff} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <ChatWidget />
      <CookieBanner />
      <Toaster position="bottom-right" theme="light" richColors />
    </BrowserRouter>
  );
}

export default App;
