import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { CookieBanner } from "@/components/site/CookieBanner";
import { ChatWidget } from "@/components/site/ChatWidget";
import ClerkAuthProvider from "@/components/auth/ClerkAuthProvider";
import HomePage from "@/pages/Home";
import AdminPage from "@/pages/Admin";
import AuthPage from "@/pages/AuthPage";
import HomeDetailPage from "@/pages/HomeDetail";
import PortfolioPage from "@/pages/Portfolio";
import ProjectDetailPage from "@/pages/ProjectDetail";
import ModularHomesPage from "@/pages/ModularHomes";
import ServicePage from "@/pages/Service";
import SmartCityPage from "@/pages/SmartCity";
import BlogPage from "@/pages/Blog";
import BlogPostPage from "@/pages/BlogPost";
import { PrivacyPage, TermsPage } from "@/pages/Legal";
import GuidePage, { GuidesPage } from "@/pages/Guides";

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
        <Route path="/smart-home/:id" element={<SmartCityPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/guides" element={<GuidesPage />} />
        <Route path="/guides/:id" element={<GuidePage />} />
        <Route path="/*" element={
          <ClerkAuthProvider>
            <Routes>
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/sign-in/*" element={<AuthPage mode="sign-in" />} />
              <Route path="/sign-up/*" element={<AuthPage mode="sign-up" />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </ClerkAuthProvider>
        } />
      </Routes>
      <ChatWidget />
      <CookieBanner />
      <Toaster position="bottom-right" theme="light" richColors />
    </BrowserRouter>
  );
}

export default App;
