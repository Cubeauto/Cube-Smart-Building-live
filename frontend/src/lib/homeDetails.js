// Indicative sample layouts (grid units) — replace with Cube's real floor plans.
// Room: [name, x, y, w, h, type] where type is living | bed | wet | service
const IMG = "https://static.prod-images.emergentagent.com/jobs/4eefcdf8-fb91-4836-96b8-87a2ff766e69/images/";

export const DETAILS = {
  "monolith-60": {
    summary: "A compact two-module home for a backyard secondary dwelling, holiday retreat or downsizer. Open living at one end, two bedrooms at the other, with the smart systems fitted during the factory build.",
    interiors: [["Kitchen & living", IMG + "989b80db699b611e7bdf041fe1378dbeae2d23c6c1bb6bfb0eea97824ba6ad9c.jpeg"], ["Bedroom 1", IMG + "5fe083f26fd5ccb79539046152a83f81399d5a0fb9dcefd712068aa2cfda043c.jpeg"], ["Kitchen", IMG + "a21a49161da023747acfe078c2181207eb2fead4ce863424c3df738beb2443c8.jpeg"], ["Bathroom", IMG + "fcdf08e0624b514d46d7ee206ead584b5c97fe5e8a342b00fad98221babf09c9.jpeg"], ["Alfresco", IMG + "5650fac943e4c8354ed4f1266f15fa93811608850f2461e23572ea1cc30695a2.jpeg"]],
    facades: [["Timber & Charcoal", IMG + "32fa23a02bd1ecce71f4c5d278ccfa6b57faf0cf43bce4d6c77270a1e210dcb9.jpeg"], ["Coastal White", IMG + "10d245b3d5eb4a0c53faeac505ec3c64e9273f194052a531ff0d9e45da9bfb4f.jpeg"], ["Brick & Bronze", IMG + "9fc4fd2054064798e2a71d881799a6263f8e8962d565c49d7b0de9581a67e56b.jpeg"]],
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
    interiors: [["Living area", IMG + "a424eb9698cccaca48e6626e901559c0388cf989b6293c5dffd36c6a501c6d82.jpeg"], ["Main bedroom", IMG + "cef1f8ff718a4107a9afff7acd3075d25200327abf887a6de7c59c34d0897ea8.jpeg"], ["Kitchen", IMG + "8f2677ecd7b9c357a36dd58ea0fe1b5f792406b5756237e68db2e014f94360ab.jpeg"], ["Bathroom", IMG + "1e7eb74242fea2a2a215994e3c3f584d6b49c9e2f2f13bb059762801591e90c8.jpeg"], ["Alfresco", IMG + "b2564e33adbfc0e8fe5ae25a977d2c79a1acc09628a31e4f37c07e3d5e2d59ac.jpeg"]],
    facades: [["Timber & Charcoal", IMG + "281851de06b9d8eb1739f201d21be83ea143540c9e9f665165e781768e3e163b.jpeg"], ["Coastal White", IMG + "c1a72682a031bb89d21c47ee61a3dab521b362d1d217b3edcee2b62bd5192145.jpeg"], ["Brick & Bronze", IMG + "55139cca62bf00ae088195a83adeb354b3b5b322e8af2d91728b92263a793ca3.jpeg"]],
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
    interiors: [["Living area", IMG + "8a68d8c5feb987d441520a8a435304308985a68591840107194edd60732b74ac.jpeg"], ["Main bedroom", IMG + "691c00b7d76785ac80b38a0fdb1b8f286e070ab646a0944aa8e65cda248699c4.jpeg"], ["Kitchen", IMG + "eaf18a90dd0d6d42ac9794df030dc28e65168aa36bbfa557e8edec7c97c0d6b7.jpeg"], ["Bathroom", IMG + "bab23d437527c2723c4058c826694b1323468434182cde4d6b9e60279049c6f9.jpeg"], ["Alfresco", IMG + "75bd39cdc06b415bc1a99c7effb9da88a6e293e5ff5b0c695211b812629a8ea8.jpeg"]],
    facades: [["Timber & Charcoal", IMG + "cb3c0b72d73bcbf1d34870d646aad3988bac9aa212aac6ec591775ad0ec27597.jpeg"], ["Coastal White", IMG + "1e84411c9d2d1c8601b137b0ce46e08f651e7fda110ce48ef87a3c51e3606e56.jpeg"], ["Brick & Bronze", IMG + "776589932d9dd1572efcb9d8d255991cc33b57b34195c887e36539cd970c7076.jpeg"]],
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
    interiors: [["Living area", IMG + "ef6267074556c31ca8c45bb4a03de586fb287d6e51e4c349fb4644e9bb43d6e5.jpeg"], ["Main bedroom", IMG + "de05a8d46e5517e6e62fdf15dfdcf52bedbae8f95a3bada7f4b53a3dd7f6ec81.jpeg"], ["Kitchen", IMG + "cf7dff3514141e2dc5895d43280cfab2a74038ec2323b974362310ce12c8b1d2.jpeg"], ["Bathroom", IMG + "846f917e5c06334b04465f36fabdae52ee29284b2e43b67570723d91c5019e7c.jpeg"], ["Alfresco", IMG + "d1695a72e33a08f67710c635d7366682c92ebf2c327535f023ed848a2bd4e671.jpeg"]],
    facades: [["Timber & Charcoal", IMG + "4e3d047faaa1cdcd2d300f909fca36e343b19299ea7c90a3fffbaf64d8227d8b.jpeg"], ["Coastal White", IMG + "054cdb1f6d83d2a136f425d16da05bf57a1522ea004c11b1c26d7d5b43091352.jpeg"], ["Brick & Bronze", IMG + "9410996e111cba1cc7d174c6d8c11dbf08b28cabd4995a28c791db8564ada281.jpeg"]],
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
