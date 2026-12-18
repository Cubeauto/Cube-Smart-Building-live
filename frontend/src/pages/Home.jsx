import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Nav } from "../components/site/Nav";
import { Hero } from "../components/site/Hero";
import { EditorialMarquee } from "../components/site/Marquee";
import { Homes } from "../components/site/Homes";
import { SmartBento } from "../components/site/SmartBento";
import { AbbSmartHome } from "../components/site/AbbSmartHome";
import { ProcessStages } from "../components/site/ProcessStages";
import { Builder } from "../components/site/Builder";
import { Consult } from "../components/site/Consult";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { scrollToId } from "../lib/api";

export default function HomePage() {
  const location = useLocation();
  const [build, setBuild] = useState({ homeId: new URLSearchParams(location.search).get("home") ?? "", autoId: "advanced", addons: ["security", "networking", "solar", "battery"] });
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return undefined;
    const t = setTimeout(() => scrollToId(id), 400);
    return () => clearTimeout(t);
  }, [location.hash]);
  const configure = (homeId) => { setBuild((b) => ({ ...b, homeId })); scrollToId("builder"); };

  return (
    <main data-testid="home-page" className="bg-[#FAFAF8]">
      <SmoothScroll />
      <Nav />
      <Hero />
      <EditorialMarquee />
      <Homes onConfigure={configure} />
      <SmartBento />
      <AbbSmartHome />
      <ProcessStages />
      <Builder state={build} setState={setBuild} />
      <Consult />
      <Footer />
    </main>
  );
}
