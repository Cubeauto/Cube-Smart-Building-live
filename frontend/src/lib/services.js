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
    id: "security", name: "Security", icon: ShieldCheck, short: "Alarm, CCTV, intercom and door access",
    title: "Home security", accent: "you can see from anywhere.",
    intro: "Alarm, cameras, video intercom and door access planned together, so you can see who is there and know what is happening at home from your phone.",
    features: [
      ["Alarm system", "Sensors on doors, windows and living areas with alerts to your phone."],
      ["CCTV cameras", "Cameras positioned to cover entries, driveways and outdoor areas."],
      ["Video intercom", "See and speak to visitors at the door or gate from inside or away."],
      ["Smart locks and access", "Keyless entry for the front door, garage and gate."],
      ["Alerts and remote viewing", "Check cameras and get notified wherever you are."],
      ["Linked to automation", "Lights and scenes can respond when the system is armed or triggered."],
    ],
    steps: ["We look at your entries, boundaries and the areas you want covered.", "We plan camera, sensor and intercom positions with you.", "We install, set up the app on your phone and show you how it works."],
    faq: [
      ["Can I view my cameras when I am away?", "Yes. Cameras and alerts can be viewed from your phone wherever you have an internet connection."],
      ["Can security be added to an existing home?", "Yes. Alarm, cameras, intercom and smart locks can be fitted to an existing home or included in a new build."],
      ["Does it connect to the rest of the smart home?", "Yes. Security can be linked with lighting and automation so the home responds as one system."],
    ],
  },
  {
    id: "networking", name: "Networking", icon: Wifi, short: "Data cabling and strong Wi-Fi in every room",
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
