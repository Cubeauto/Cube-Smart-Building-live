import { LayoutPanelTop, ShieldCheck, Wifi, Sun } from "lucide-react";

// Service pages. General descriptions only: no prices, savings, warranties or project claims.
export const SERVICES = [
  {
    id: "automation", name: "Automation", video: "https://cubeautomation.com.au/public/front/video/Cube-N.mp4", icon: LayoutPanelTop, short: "ABB free@home lighting, climate, blinds and music",
    title: "Home automation", accent: "that just works.",
    intro: "Lighting, climate, blinds, music and door access brought together in one ABB-free@home system, controlled from wall panels, one app or your voice.",
    features: [
      ["Smart lighting", "Dimming, scenes and schedules in every room."],
      ["Heating and cooling", "Climate zones you can set room by room and control from anywhere."],
      ["Motorised blinds and curtains", "Blinds, curtains and shutters that move with the sun or at a tap."],
      ["Multi-room music", "Music in any room, streamed and controlled from one app."],
      ["Wall touch panels", "OneTouch glass panels that put the whole home at your fingertips."],
      ["App and voice control", "The ABB-free@home app, plus Alexa, Google Assistant and Apple HomeKit."],
    ],
    steps: ["We walk through how you live and which rooms matter most.", "We design the scenes, zones and controls for each room.", "We install and set everything up, then show you how to use it."],
    faq: [
      ["Can automation be added to a home I already live in?", "Yes. ABB-free@home can be installed in an existing home as well as built into a new modular one. We look at your current wiring first and recommend the best approach."],
      ["Do I need my phone to turn on a light?", "No. Wall switches and panels work as normal. The app and voice control are extra ways to control the same things."],
      ["Does it work with other brands?", "ABB-free@home connects with many compatible products, including Philips Hue, Sonos and Matter devices. Tell us what you already own and we will check."],
    ],
  },
  {
    id: "security", name: "Security", icon: ShieldCheck, short: "Ajax alarm, NYX colour CCTV, intercom and access",
    banner: "https://customer-assets-v7afamib.emergentagent.net/job_cubesmart-modular--8y1kmw41/artifacts/6aec30adfe4ca33e_Gemini_Generated_Image_8c8b92eccc33c6a6.webp",
    bannerAlt: "Total protection, smart control: Ajax wireless alarm hub and motion detector beside an NYX pan-tilt-zoom CCTV camera",
    seoTitle: "Ajax Alarms and NYX 24-Hour Colour CCTV, Australia-Wide",
    seoDescription: "Home security by Cube Smart Building: Ajax wireless intrusion alarms, NYX 24-hour colour CCTV with 360° PTZ cameras, and instant mobile alerts. Servicing Australia-wide.",
    title: "Home security", accent: "with Ajax and NYX.",
    intro: "An Ajax wireless intrusion alarm and NYX 24-hour colour CCTV, planned together with intercom and door access, so you can see and control your home's security from your phone.",
    features: [
      ["Ajax wireless intrusion alarm", "An Ajax hub with wireless sensors on doors, windows and living areas, so there is no cabling through finished walls."],
      ["Motion detectors with photo", "Ajax motion detectors can take a photo when triggered, so you can see what set the alarm off."],
      ["NYX 24-hour colour CCTV", "NYX cameras that stay in colour day and night, covering entries, driveways and outdoor areas."],
      ["360° PTZ surveillance", "Pan, tilt and zoom cameras that can look right around the property from one position."],
      ["Instant mobile alerts", "Alarm events and camera views sent to your phone, wherever you are."],
      ["Intercom and door access", "Video intercom and keyless entry for the front door, garage and gate, linked with your automation."],
    ],
    steps: ["We look at your entries, boundaries and the areas you want covered.", "We plan the Ajax sensors and NYX camera positions with you.", "We install, set up the apps on your phone and show you how it works."],
    faq: [
      ["What is an Ajax alarm system?", "Ajax is a wireless intrusion alarm. A central hub talks to sensors on doors, windows and in rooms, and sends alerts to your phone when something is triggered."],
      ["Do the NYX cameras show colour at night?", "Yes. The NYX cameras we install are 24-hour colour cameras, so footage stays in colour after dark instead of switching to black and white."],
      ["Can I view my cameras when I am away?", "Yes. Cameras and alerts can be viewed from your phone wherever you have an internet connection."],
      ["Can security be added to an existing home?", "Yes. Because the Ajax alarm is wireless, it suits existing homes as well as new builds. Cameras, intercom and smart locks can be fitted to either."],
    ],
  },
  {
    id: "networking", name: "Networking",
    banner: "https://customer-assets-v7afamib.emergentagent.net/job_cubesmart-modular--8y1kmw41/artifacts/838f3ff11c4aa0cb_Gemini_Generated_Image_f5a35eb86c573934.webp",
    bannerAlt: "UniFi WiFi 6 networking: ceiling access point, network switch and gateway, with high-speed WiFi 6, mesh coverage, security and app control", icon: Wifi, short: "Data cabling and strong Wi-Fi in every room",
    title: "Home networking", accent: "behind every smart system.",
    intro: "Data cabling, a tidy network rack and well-placed Wi-Fi access points, so streaming, working from home and every smart device has a reliable connection.",
    features: [
      ["Structured data cabling", "Cabled points where you need them: office, TV, cameras and access points."],
      ["Whole-home Wi-Fi", "Access points placed for even coverage indoors and out."],
      ["Network rack", "One neat, labelled home for the modem, switch and recorders."],
      ["Ready for cameras and intercom", "The cabling that security, intercom and automation rely on."],
      ["Working from home", "A stable wired connection for the study or home office."],
      ["Room to grow", "Spare capacity planned in, so adding devices later is simple."],
    ],
    steps: ["We map where you use the internet and what needs a cabled point.", "We design the cabling, rack and access point positions.", "We install, test each point and label everything."],
    faq: [
      ["Why not just use Wi-Fi for everything?", "Wi-Fi is convenient, but cabled connections are more dependable for cameras, TVs and home offices. A good home network uses both."],
      ["When should networking be planned?", "As early as possible. Cabling is simplest to run during the build, before walls and ceilings are closed."],
      ["Can you improve the Wi-Fi in an existing home?", "Yes. We can add cabled access points and tidy up the existing equipment to improve coverage."],
    ],
  },
  {
    id: "energy", name: "Energy", icon: Sun, short: "Solar, battery, monitoring and EV charging",
    title: "Home energy", accent: "you can see and manage.",
    intro: "Rooftop solar, battery storage, energy monitoring and EV charging designed as one system, so you can see what your home makes and uses.",
    features: [
      ["Rooftop solar", "Panels sized and positioned to suit your roof and how you use power."],
      ["Battery storage", "Store solar energy for the evening, with backup options to discuss."],
      ["Energy monitoring", "See what your home uses and generates, from the app."],
      ["EV charging", "ABB home EV charging that can run on your solar."],
      ["Smart control", "Automation can run appliances and climate when energy is available."],
      ["Ready for later", "Homes can be prepared now for a battery or charger added down the track."],
    ],
    steps: ["We look at your roof, your power use and what you want to run.", "We design the solar, battery and charging to work together.", "We install, connect the monitoring and walk you through the app."],
    faq: [
      ["Are there rebates for solar or batteries?", "Rebates and incentives differ between states and change over time. Check the current programs for your state, and we can talk through what may apply."],
      ["Can I add a battery later?", "Yes. A home can be set up for solar now and prepared so a battery or EV charger can be added later."],
      ["How much will I save?", "That depends on your home, your power use and your energy plan, so we do not quote a general figure. We can discuss your situation in a consultation."],
    ],
  },
];
