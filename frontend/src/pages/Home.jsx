import { useState } from "react";
import { Nav } from "../components/site/Nav";
import { Hero } from "../components/site/Hero";
import { EditorialMarquee } from "../components/site/Marquee";
import { Homes } from "../components/site/Homes";
import { SmartBento } from "../components/site/SmartBento";
import { Process } from "../components/site/Process";
import { Builder } from "../components/site/Builder";
import { Consult } from "../components/site/Consult";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { scrollToId } from "../lib/api";

export default function HomePage() {
  const [build, setBuild] = useState({ homeId: "", autoId: "advanced", addons: ["security", "networking", "solar", "battery"] });
  const configure = (homeId) => { setBuild((b) => ({ ...b, homeId })); scrollToId("builder"); };

  return (
    <main data-testid="home-page" className="bg-[#0B0D11]">
      <SmoothScroll />
      <Nav />
      <Hero />
      <EditorialMarquee />
      <Homes onConfigure={configure} />
      <SmartBento />
      <Process />
      <Builder state={build} setState={setBuild} />
      <Consult />
      <Footer />
    </main>
  );
}
