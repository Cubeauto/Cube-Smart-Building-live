// Indicative sample layouts (grid units) — replace with Cube's real floor plans.
// Room: [name, x, y, w, h, type] where type is living | bed | wet | service
export const DETAILS = {
  "monolith-60": {
    summary: "A compact two-module home for a backyard secondary dwelling, holiday retreat or downsizer. Open living at one end, two bedrooms at the other, with the smart systems pre-wired in the factory.",
    grid: [14, 8],
    levels: [{
      name: "Ground floor",
      rooms: [["Kitchen & Living", 0, 0, 8, 4, "living"], ["Bedroom 1", 8, 0, 6, 4, "bed"], ["Bedroom 2", 0, 4, 5, 4, "bed"],
        ["Bathroom", 5, 4, 3, 4, "wet"], ["Laundry", 8, 4, 2, 4, "service"], ["Entry", 10, 4, 4, 4, "service"]],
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
    grid: [16, 10],
    levels: [{
      name: "Ground floor",
      rooms: [["Living", 0, 0, 7, 5, "living"], ["Kitchen & Dining", 7, 0, 5, 5, "living"], ["Main bedroom", 12, 0, 4, 5, "bed"],
        ["Ensuite", 12, 5, 4, 2, "wet"], ["Walk-in robe", 12, 7, 4, 3, "service"], ["Bedroom 2", 0, 5, 4, 5, "bed"],
        ["Bathroom", 4, 5, 3, 3, "wet"], ["Laundry", 4, 8, 3, 2, "service"], ["Bedroom 3", 7, 5, 5, 5, "bed"]],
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
    grid: [14, 8],
    levels: [
      { name: "Ground floor", rooms: [["Living", 0, 0, 7, 5, "living"], ["Kitchen & Dining", 7, 0, 7, 5, "living"], ["Bedroom 4", 0, 5, 4, 3, "bed"],
        ["Bathroom", 4, 5, 3, 3, "wet"], ["Laundry", 7, 5, 3, 3, "service"], ["Stairs", 10, 5, 4, 3, "service"]] },
      { name: "Upper floor", rooms: [["Main bedroom", 0, 0, 6, 5, "bed"], ["Ensuite", 6, 0, 3, 2, "wet"], ["Walk-in robe", 6, 2, 3, 3, "service"],
        ["Bedroom 2", 9, 0, 5, 5, "bed"], ["Bedroom 3", 0, 5, 4, 3, "bed"], ["Bathroom", 4, 5, 3, 3, "wet"], ["Study nook", 7, 5, 3, 3, "living"], ["Stairs", 10, 5, 4, 3, "service"]] },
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
    grid: [16, 9],
    levels: [
      { name: "Ground floor", rooms: [["Living", 0, 0, 6, 5, "living"], ["Kitchen & Dining", 6, 0, 6, 5, "living"], ["Dual-living kitchenette", 12, 0, 4, 4, "living"],
        ["Bedroom 5", 12, 4, 4, 5, "bed"], ["Dual-living bath", 9, 5, 3, 4, "wet"], ["Laundry", 6, 5, 3, 4, "service"], ["Bedroom 4", 3, 5, 3, 4, "bed"], ["Stairs", 0, 5, 3, 4, "service"]] },
      { name: "Upper floor", rooms: [["Main bedroom", 0, 0, 6, 5, "bed"], ["Ensuite", 6, 0, 3, 3, "wet"], ["Walk-in robe", 6, 3, 3, 2, "service"],
        ["Bedroom 2", 9, 0, 4, 5, "bed"], ["Ensuite 2", 13, 0, 3, 5, "wet"], ["Stairs", 0, 5, 3, 4, "service"], ["Bedroom 3", 3, 5, 5, 4, "bed"],
        ["Bathroom", 8, 5, 3, 4, "wet"], ["Retreat", 11, 5, 5, 4, "living"]] },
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
