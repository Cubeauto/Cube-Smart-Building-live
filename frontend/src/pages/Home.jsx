import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Nav } from "../components/site/Nav";
import { Hero } from "../components/site/Hero";
import { EditorialMarquee } from "../components/site/Marquee";
import { SmartSystems } from "../components/site/SmartSystems";
import { Audiences } from "../components/site/Audiences";
import { ProcessStages } from "../components/site/ProcessStages";
import { Builder } from "../components/site/Builder";
import { About } from "../components/site/About";
import { Enquiry } from "../components/site/Enquiry";
import { ProjectsStrip } from "../components/site/ProjectsStrip";
import { Footer } from "../components/site/Footer";
import { HomesTeaser } from "../components/site/HomesTeaser";
import { HomeFaq, homeFaqLd } from "../components/site/HomeFaq";
import { BlogStrip } from "../components/site/BlogStrip";
import { DETAILS } from "../lib/homeDetails";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { scrollToId, useGoTo } from "../lib/api";
import { useSeo, DEFAULT_TITLE, DEFAULT_DESC } from "../lib/seo";
import { HOMES, AUTOMATION, ADDONS } from "../lib/content";

export default function HomePage() {
  const location = useLocation();
  const presetHome = new URLSearchParams(location.search).get("home") ?? "";
  const [project, setProject] = useState(new URLSearchParams(location.search).get("project") ?? "");
  const [build, setBuild] = useState({ homeId: presetHome, facade: new URLSearchParams(location.search).get("facade") ?? "", autoId: "advanced", addons: ["security", "networking", "solar", "battery"], touched: !!presetHome });
  const [type, setType] = useState("new");
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return undefined;
    const t = setTimeout(() => scrollToId(id), 400);
    return () => clearTimeout(t);
  }, [location.hash]);
  useSeo({ title: DEFAULT_TITLE, description: DEFAULT_DESC, jsonLd: homeFaqLd, keywords: "ABB free@home installer, Ajax alarm, NYX CCTV, UniFi WiFi 6, Sigenergy battery, EV charging, smart home upgrade, 95% factory built homes" });
  const goTo = useGoTo();
  const pick = (id, target) => { setType(id); goTo(target); };
  const home = HOMES.find((h) => h.id === build.homeId);
  const facades = DETAILS[build.homeId]?.facades ?? [];
  const pkg = {
    facade: (facades.find(([n]) => n === build.facade) ?? facades[0])?.[0] ?? "",
    touched: build.touched, home: home?.name ?? "", storeys: home?.storeys ?? "",
    automation: AUTOMATION.find((a) => a.id === build.autoId)?.name ?? "",
    addons: ADDONS.filter((a) => build.addons.includes(a.id)).map((a) => a.name),
  };

  return (
    <main data-testid="home-page" className="bg-[#FAFAF8]">
      <SmoothScroll />
      <Nav />
      <Hero />
      <EditorialMarquee />
      <SmartSystems />
      <Audiences onPick={pick} />
      <HomesTeaser />
      <ProcessStages />
      <Builder state={build} setState={(s) => setBuild({ ...s, touched: true })} />
      <ProjectsStrip />
      <About />
      <BlogStrip />
      <HomeFaq />
      <Enquiry type={type} setType={setType} pkg={pkg} project={project} clearProject={() => setProject("")} />
      <Footer />
    </main>
  );
}
