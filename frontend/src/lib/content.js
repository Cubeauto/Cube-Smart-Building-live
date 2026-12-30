// Shown in the footer. Only add licences and logos the business has confirmed, with the licence holder's exact name.
export const LICENCES = []; // { type: "Security firm licence (Qld)", number: "", holder: "" }
export const FOOTER_LOGOS = [
  { id: "abb", src: "/logos/abb.png", alt: "ABB", caption: "free@home", height: "h-6" },
  { id: "knx", src: "/logos/knx.png", alt: "KNX", height: "h-9" },
];

export const CONTACT = {
  company: "Cube Smart Building Group Pty Ltd",
  phone: "1300 991 272",
  phoneHref: "tel:1300991272",
  email: "101@cubesmartbuilding.com.au",
  hours: "Office: Mon – Fri, 8:00 am – 5:00 pm",
  coverage: "Australia-wide",
  reviewsHref: "https://www.google.com/search?q=Cube+Smart+Building+Group&hl=en",
  socials: [
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Cubeautomation/" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/cubeautomation/" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/cubeautomation/" },
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com/channel/UCP3usfbmryh-TWZqV0awlaQ" },
  ],
};

export const IMG = {
  hero: "/images/hero-smart-modular-home.jpg",
  heroOld: "https://images.unsplash.com/photo-1706164971302-e30c0640cc3b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1800",
  night: "https://images.unsplash.com/photo-1657346088167-b982455bf29a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  panel: "https://images.pexels.com/photos/16423104/pexels-photo-16423104.jpeg?auto=compress&cs=tinysrgb&w=1200",
  cctv: "https://images.pexels.com/photos/207574/pexels-photo-207574.jpeg?auto=compress&cs=tinysrgb&w=1000",
  solar: "https://images.unsplash.com/photo-1605980413988-9ff24c537935?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  crane: "https://images.unsplash.com/photo-1686358244570-631340cbbd22?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
};

// Sample homes: sizes and layouts are placeholders until Cube supplies its own plans and photos.
export const HOMES = [
  {
    id: "monolith-60", storeys: "single", series: "Monolith", name: "Monolith 60",
    tagline: "Compact single-storey retreat or secondary dwelling",
    area: "65 m²", beds: 2, baths: 1, modules: 2,
    image: "/images/monolith-60-facade-timber-charcoal.jpg",
    oldImage: "https://images.unsplash.com/photo-1712924833046-1c54abac2840?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  },
  {
    id: "monolith-120", storeys: "single", series: "Monolith", name: "Monolith 120",
    tagline: "Contemporary single-storey family home",
    area: "130 m²", beds: 3, baths: 2, modules: 4,
    image: "/images/monolith-120-facade-timber-charcoal.jpg",
    oldImage: "https://images.unsplash.com/photo-1726471809607-b7f016a1696e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  },
  {
    id: "apex-220", storeys: "double", series: "Apex", name: "Apex 220",
    tagline: "Double-storey home with stacked modules and terrace",
    area: "227 m²", beds: 4, baths: 3, modules: 8,
    image: "/images/apex-220-facade-timber-charcoal.jpg",
  },
  {
    id: "apex-280", storeys: "double", series: "Apex", name: "Apex 280 Dual Living",
    tagline: "Double-storey home with dual-living layout",
    area: "288 m²", beds: 5, baths: 4, modules: 10,
    image: "/images/apex-280-facade-timber-charcoal.jpg",
  },
];

export const AUTOMATION = [
  { id: "essentials", name: "free@home Essentials", detail: "Smart lighting, switches and scenes for the main living areas, controlled from the app." },
  { id: "advanced", name: "free@home Advanced", detail: "Whole-home lighting, blinds, climate and scenes with a wall touch panel." },
  { id: "whole-home", name: "free@home Whole Home", detail: "Every room automated, plus energy, security and intercom tied into one system." },
];

export const ADDONS = [
  { id: "security", name: "Security & CCTV", detail: "Alarm, cameras and remote alerts" },
  { id: "intercom", name: "Intercom & access control", detail: "Video door station and smart locks" },
  { id: "networking", name: "Networking & Wi-Fi", detail: "Data cabling, rack and whole-home Wi-Fi" },
  { id: "solar", name: "Solar power", detail: "Rooftop solar system sized to the home" },
  { id: "battery", name: "Home battery", detail: "Store solar for night use and backup" },
  { id: "blinds", name: "Motorised blinds", detail: "Blinds, curtains and shutters on scenes" },
  { id: "music", name: "Multi-room music", detail: "Speakers and streaming in chosen rooms" },
  { id: "ev", name: "EV charger", detail: "ABB home EV charging" },
];

export const SERVICES = [
  { id: "abb", title: "ABB free@home", tag: "Automation" },
  { id: "security", title: "Security", tag: "CCTV · Alarm · Intercom · Access" },
  { id: "networking", title: "Networking", tag: "Data · Wi-Fi · Rack" },
  { id: "energy", title: "Solar + Battery", tag: "Energy" },
  { id: "ev", title: "EV Charging", tag: "ABB Terra" },
];

export const PROCESS = [
  { n: "01", where: "Planning", t: "Design & Approvals", items: ["Site assessment and project briefing", "Architectural design and floor-plan development", "Structural and steel-frame engineering", "Energy-efficiency considerations", "Building approval documentation and certification", "Coordination of plumbing, mechanical & smart-home services", "Material and finish selections", "Construction documentation"] },
  { n: "02", where: "On site", t: "Site Preparation", items: ["Site establishment and preparation", "Excavation and earthworks where required", "Stormwater and drainage coordination", "Plumbing under-slab works and power provisions", "Termite management where required", "Reinforcement, formwork and concrete slab construction", "Inspection and preparation to receive the modules"] },
  { n: "03", where: "Factory", t: "Steel Frame Assembly", items: ["Factory manufacture of engineered steel-frame components", "Module-by-module assembly on the factory floor", "Wall-frame installation", "Structural connections, floor framing and bracing", "Roof trusses and structural steel", "Installation and inspection per engineering requirements"] },
  { n: "04", where: "Factory", t: "Roof & External Cladding", items: ["Roof structure and roofing materials", "Sarking and weather protection", "External wall cladding", "Insulation systems", "Flashings, windows and external doors", "External waterproofing, fascia and gutters"] },
  { n: "05", where: "Factory", t: "Services Rough-In", items: ["Main switchboard, lighting and power", "Data and communications infrastructure", "Smart-home cabling and security/CCTV infrastructure", "Solar, battery and EV charging provisions where selected", "Water, hot-water, waste and drainage services", "Kitchen, bathroom and laundry service connections"] },
  { n: "06", where: "Factory", t: "Internal Linings & Flooring", items: ["Internal wall and ceiling linings", "Plasterboard and wet-area waterproofing", "Internal doors, skirting and architraves", "Flooring installation", "Painting preparation and finishing"] },
  { n: "07", where: "Factory", t: "Kitchen & Cabinetry", items: ["Kitchen cabinetry and pantry", "Benchtops and splashbacks", "Hardware and appliance coordination", "Bathroom vanities and laundry cabinetry", "Built-in wardrobes and storage solutions"] },
  { n: "08", where: "Factory + site", t: "Finishes & Commissioning", items: ["Final painting and finishing", "Light fittings, switches, outlets and plumbing fixtures", "Kitchen appliances and final fit-out", "Smart-home programming", "Security, CCTV and intercom commissioning", "Network testing", "Solar, battery and EV charger commissioning", "Transport, placement and joining of modules on site", "Site service connections", "Final inspections, defect rectification & customer demonstration"] },
];

export const MARQUEE = [
  "ABB free@home", "Single storey", "Double storey", "Security & CCTV", "Networking",
  "Motorised blinds", "Multi-room music", "Solar + Battery", "EV charging", "Home upgrades", "Australia-wide",
];

export const TIMES = ["8:00 am", "9:00 am", "10:00 am", "11:00 am", "1:00 pm", "2:00 pm", "3:00 pm", "4:00 pm"];
