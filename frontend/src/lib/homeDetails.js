// Indicative sample layouts (grid units) — replace with Cube's real floor plans.
// Room: [name, x, y, w, h, type] where type is living | bed | wet | service

export const DETAILS = {
  "monolith-60": {
    summary: "A compact two-module home for a backyard secondary dwelling, holiday retreat or downsizer. Open living at one end, two bedrooms at the other, with the smart systems fitted during the factory build.",
    interiors: [["Kitchen & living", "/images/monolith-60-kitchen-living.jpg"], ["Bedroom 1", "/images/monolith-60-bedroom-1.jpg"], ["Kitchen", "/images/monolith-60-kitchen.jpg"], ["Bathroom", "/images/monolith-60-bathroom.jpg"], ["Alfresco", "/images/monolith-60-alfresco.jpg"]],
    facades: [["Timber & Charcoal", "/images/monolith-60-facade-timber-charcoal.jpg"], ["Coastal White", "/images/monolith-60-facade-coastal-white.jpg"], ["Brick & Bronze", "/images/monolith-60-facade-brick-bronze.jpg"]],
    grid: [18, 10],
    levels: [{
      name: "Ground floor",
      rooms: [["Kitchen & Living", 0, 0, 8, 10, "living"], ["Bathroom", 8, 0, 4, 4, "wet"], ["Laundry", 8, 4, 4, 3, "service"], ["Entry", 8, 7, 4, 3, "service"],
        ["Bedroom 1", 12, 0, 6, 5, "bed"], ["Bedroom 2", 12, 5, 6, 5, "bed"]],
    }],
    smart: [
      ["abb", "ABB free@home lighting & scenes", "Smart switches in every room with Morning, Away and Night scenes in the app."],
      ["security", "Security & video intercom", "Alarm with phone alerts and a video door station at the entry."],
      ["networking", "Whole-home Wi-Fi", "Data point in living and bedrooms, with one ceiling access point."],
      ["energy", "Solar ready", "Roof and switchboard prepared for solar and a future battery."],
    ],
  },
  "monolith-120": {
    summary: "A single-storey family home across four modules. Living, kitchen and dining flow to the outdoors, with the main suite separated from the kids' bedrooms.",
    interiors: [["Living area", "/images/monolith-120-living-area.jpg"], ["Main bedroom", "/images/monolith-120-main-bedroom.jpg"], ["Kitchen", "/images/monolith-120-kitchen.jpg"], ["Bathroom", "/images/monolith-120-bathroom.jpg"], ["Alfresco", "/images/monolith-120-alfresco.jpg"]],
    facades: [["Timber & Charcoal", "/images/monolith-120-facade-timber-charcoal.jpg"], ["Coastal White", "/images/monolith-120-facade-coastal-white.jpg"], ["Brick & Bronze", "/images/monolith-120-facade-brick-bronze.jpg"]],
    grid: [24, 15],
    levels: [{
      name: "Ground floor",
      rooms: [["Living", 0, 0, 9, 9, "living"], ["Kitchen & Dining", 9, 0, 8, 9, "living"], ["Main bedroom", 17, 0, 7, 6, "bed"],
        ["Ensuite", 17, 6, 3, 4, "wet"], ["Walk-in robe", 20, 6, 4, 4, "service"], ["Bedroom 3", 17, 10, 7, 5, "bed"],
        ["Bedroom 2", 0, 9, 6, 6, "bed"], ["Bathroom", 6, 9, 4, 6, "wet"], ["Laundry", 10, 9, 3, 6, "service"], ["Entry", 13, 9, 4, 6, "service"]],
    }],
    smart: [
      ["abb", "ABB free@home lighting, blinds & climate", "Wall touch panel in the kitchen, scene control across every room."],
      ["security", "Security, CCTV & smart lock", "Alarm, cameras covering entries and a smart lock linked to the intercom."],
      ["networking", "Structured cabling & Wi-Fi", "Data cabling to each room, network cabinet and full Wi-Fi coverage."],
      ["energy", "Solar + battery", "Rooftop solar with a home battery and energy view in the app."],
      ["ev", "EV charger ready", "Circuit and location prepared for an ABB home charger."],
    ],
  },
  "apex-220": {
    summary: "A double-storey home built from stacked modules. Open living and a guest bedroom downstairs, with the main suite and two bedrooms upstairs.",
    interiors: [["Living area", "/images/apex-220-living-area.jpg"], ["Main bedroom", "/images/apex-220-main-bedroom.jpg"], ["Kitchen", "/images/apex-220-kitchen.jpg"], ["Bathroom", "/images/apex-220-bathroom.jpg"], ["Alfresco", "/images/apex-220-alfresco.jpg"]],
    facades: [["Timber & Charcoal", "/images/apex-220-facade-timber-charcoal.jpg"], ["Coastal White", "/images/apex-220-facade-coastal-white.jpg"], ["Brick & Bronze", "/images/apex-220-facade-brick-bronze.jpg"]],
    grid: [21, 15],
    levels: [
      { name: "Ground floor", rooms: [["Living", 0, 0, 10, 9, "living"], ["Kitchen & Dining", 10, 0, 11, 9, "living"], ["Bedroom 4", 0, 9, 6, 6, "bed"],
        ["Bathroom", 6, 9, 4, 6, "wet"], ["Laundry", 10, 9, 4, 6, "service"], ["Stairs", 14, 9, 4, 6, "service"], ["Entry", 18, 9, 3, 6, "service"]] },
      { name: "Upper floor", rooms: [["Main bedroom", 0, 0, 7, 6, "bed"], ["Ensuite", 7, 0, 4, 3, "wet"], ["Walk-in robe", 7, 3, 4, 3, "service"],
        ["Bedroom 2", 11, 0, 5, 6, "bed"], ["Bedroom 3", 16, 0, 5, 6, "bed"], ["Landing", 0, 6, 21, 3, "service"],
        ["Study nook", 0, 9, 6, 6, "living"], ["Bathroom", 6, 9, 5, 6, "wet"], ["Linen", 11, 9, 3, 6, "service"], ["Stairs", 14, 9, 4, 6, "service"], ["Store", 18, 9, 3, 6, "service"]] },
    ],
    smart: [
      ["abb", "ABB free@home across both floors", "Lighting, blinds and climate zoned per level, touch panels upstairs and down."],
      ["security", "Security, CCTV & access control", "Perimeter cameras, alarm, video intercom and smart locks."],
      ["networking", "Multi-level networking", "Network rack, data cabling and Wi-Fi access points on each floor."],
      ["energy", "Solar + battery", "Rooftop solar and battery storage with backup for essential circuits."],
      ["ev", "ABB EV charger", "Home EV charging that can run on your own solar."],
    ],
  },
  "apex-280": {
    summary: "A double-storey home with a self-contained dual-living wing downstairs — ideal for multi-generational families or a teenager's retreat.",
    interiors: [["Living area", "/images/apex-280-living-area.jpg"], ["Main bedroom", "/images/apex-280-main-bedroom.jpg"], ["Kitchen", "/images/apex-280-kitchen.jpg"], ["Bathroom", "/images/apex-280-bathroom.jpg"], ["Alfresco", "/images/apex-280-alfresco.jpg"]],
    facades: [["Timber & Charcoal", "/images/apex-280-facade-timber-charcoal.jpg"], ["Coastal White", "/images/apex-280-facade-coastal-white.jpg"], ["Brick & Bronze", "/images/apex-280-facade-brick-bronze.jpg"]],
    grid: [25, 16],
    levels: [
      { name: "Ground floor", rooms: [["Living", 0, 0, 9, 9, "living"], ["Kitchen & Dining", 9, 0, 9, 9, "living"], ["Dual-living kitchenette", 18, 0, 7, 6, "living"],
        ["Bedroom 5", 18, 6, 7, 6, "bed"], ["Dual-living bath", 18, 12, 7, 4, "wet"], ["Stairs", 0, 9, 4, 7, "service"], ["Bedroom 4", 4, 9, 6, 7, "bed"],
        ["Laundry", 10, 9, 4, 7, "service"], ["Entry", 14, 9, 4, 7, "service"]] },
      { name: "Upper floor", rooms: [["Main bedroom", 0, 0, 7, 6, "bed"], ["Ensuite", 7, 0, 4, 3, "wet"], ["Walk-in robe", 7, 3, 4, 3, "service"],
        ["Bedroom 2", 11, 0, 6, 6, "bed"], ["Ensuite 2", 17, 0, 3, 6, "wet"], ["Bedroom 3", 20, 0, 5, 6, "bed"], ["Landing", 0, 6, 25, 3, "service"],
        ["Stairs", 0, 9, 4, 7, "service"], ["Bathroom", 4, 9, 5, 7, "wet"], ["Retreat", 9, 9, 9, 7, "living"], ["Study", 18, 9, 7, 7, "living"]] },
    ],
    smart: [
      ["abb", "ABB free@home for two households", "Separate scenes and controls for the main home and the dual-living wing."],
      ["security", "Security, CCTV & dual entry access", "Cameras, alarm and separate intercom and smart locks for each entry."],
      ["networking", "Rack-mounted networking", "Central network rack, cabling to every room and Wi-Fi on both floors."],
      ["energy", "Solar + battery", "Larger solar system and battery storage sized for two households."],
      ["ev", "ABB EV charger", "Home EV charging with load management."],
    ],
  },
};
