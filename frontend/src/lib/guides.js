// State and territory guides. General information only: no prices, rebates, rules or Cube project claims.
export const GUIDES = [
  {
    id: "new-south-wales", name: "New South Wales", short: "NSW",
    places: ["Sydney", "Newcastle", "Wollongong", "Central Coast", "Northern Rivers", "Riverina", "Blue Mountains"],
    intro: "From humid coastal suburbs to cold tableland towns and hot inland plains, New South Wales covers several very different climates. A modular home and its smart systems should be planned around the one your block sits in.",
    climate: [
      ["Coast, mountains and inland", "Coastal areas are mild and humid, the ranges get frost and occasional snow, and the west is hot and dry. Insulation, glazing and shading choices change with each."],
      ["Bushfire-prone land", "Many blocks near bushland are mapped as bushfire-prone. That can affect the materials and details a home needs, so it is worth checking early."],
      ["Salt air near the ocean", "Close to the coast, exterior finishes and fixings need to cope with salt. Ask about suitable cladding and roofing for your distance from the water."],
    ],
    smart: "Zoned climate control and automated blinds help in areas with warm days and cool nights. Solar with a battery suits homes that use most of their power in the evening.",
  },
  {
    id: "victoria", name: "Victoria", short: "VIC",
    places: ["Melbourne", "Geelong", "Ballarat", "Bendigo", "Mornington Peninsula", "Gippsland", "Shepparton"],
    intro: "Victoria has cool winters, changeable weather and a real difference between the coast, the alpine country and the dry north-west. Comfort through winter is usually the first thing homeowners ask about.",
    climate: [
      ["Cool winters", "Heating matters for much of the year. Good insulation, well-sealed construction and quality glazing make the biggest difference to comfort."],
      ["Four seasons in a day", "Weather can swing quickly. Automation that reacts to temperature and sun, rather than fixed timers, keeps rooms steady."],
      ["Bushfire-prone land", "Large parts of regional Victoria and the city fringe are bushfire-prone. Check how your block is mapped before settling on materials."],
    ],
    smart: "Room-by-room heating schedules, automated blinds for winter sun and energy monitoring are popular. Many households also plan for an all-electric home with solar.",
  },
  {
    id: "queensland", name: "Queensland", short: "QLD",
    places: ["Brisbane", "Gold Coast", "Sunshine Coast", "Ipswich", "Toowoomba", "Townsville", "Cairns"],
    intro: "Queensland is warm for most of the year, humid on the coast and tropical in the north. Homes here are planned around shade, airflow and summer storms.",
    climate: [
      ["Heat and humidity", "Shading, cross-ventilation and ceiling fans do a lot of the work before air conditioning is needed. Covered outdoor living is part of everyday life."],
      ["Cyclone regions in the north", "Northern coastal areas are in cyclone regions, which affects how a home is engineered and tied down. Confirm the wind rating for your site."],
      ["Storms and flooding", "Summer storms are common and some blocks are flood-mapped. Check your local council's mapping before choosing a design and floor level."],
    ],
    smart: "With plenty of sun, solar and battery systems are widely used. Automated blinds, fans and air conditioning zones help keep cooling under control, and surge protection is worth discussing.",
  },
  {
    id: "western-australia", name: "Western Australia", short: "WA",
    places: ["Perth", "Mandurah", "Bunbury", "Margaret River", "Geraldton", "Kalgoorlie", "Broome"],
    intro: "Western Australia runs from a mild south-west to a hot, dry interior and a tropical north. With 95% of a Cube home built in the factory, far less work has to happen on a distant block.",
    climate: [
      ["Hot, dry summers", "Around Perth and the south-west, summers are hot and dry with cooling afternoon sea breezes. Shading and ventilation are key."],
      ["Remote and regional sites", "Many blocks are a long way from major centres. Access, transport route and site services should be looked at early in planning."],
      ["Cyclone regions in the north-west", "The Pilbara and Kimberley coasts are in cyclone regions, which changes how a home is engineered. Confirm the wind rating for your site."],
    ],
    smart: "Strong sunshine suits solar and battery storage. Remote monitoring of security, energy and climate is useful where the home is not always occupied.",
  },
  {
    id: "south-australia", name: "South Australia", short: "SA",
    places: ["Adelaide", "Adelaide Hills", "Barossa Valley", "Fleurieu Peninsula", "Mount Gambier", "Whyalla", "Port Lincoln"],
    intro: "South Australia has hot, dry summers and cool winters, with heatwaves a regular part of the year. Homes need to stay comfortable at both ends of the thermometer.",
    climate: [
      ["Summer heatwaves", "Runs of very hot days are common. Shading, insulation and the ability to cool the house ahead of the peak all help."],
      ["Cool winters in the hills", "The Adelaide Hills and the south-east are noticeably cooler and wetter than the plains, so heating and glazing matter more there."],
      ["Bushfire-prone land", "The hills and many regional areas are bushfire-prone. Check how your block is mapped before choosing materials."],
    ],
    smart: "Solar with a battery, energy monitoring and automated blinds are a natural fit. Scenes that pre-cool the home before a hot afternoon are a simple, useful addition.",
  },
  {
    id: "tasmania", name: "Tasmania", short: "TAS",
    places: ["Hobart", "Launceston", "Devonport", "Burnie", "Huon Valley", "East Coast"],
    intro: "Tasmania is the coolest state, with cold winters, mild summers and plenty of wind and rain in the west. Warmth and weather-tightness come first.",
    climate: [
      ["Cold winters", "Heating is used for much of the year. High levels of insulation, good glazing and well-sealed construction pay off in comfort."],
      ["Wind and rain", "Exposed and coastal sites see strong winds. Orientation, sheltered entries and durable exterior finishes are worth planning for."],
      ["Sloping and rural blocks", "Many blocks are sloping or rural. Access for delivery and the type of footings should be checked before a design is chosen."],
    ],
    smart: "Room-by-room heating control, schedules that warm the home before you arrive and energy monitoring are the most asked-for features.",
  },
  {
    id: "australian-capital-territory", name: "Australian Capital Territory", short: "ACT",
    places: ["Canberra", "Belconnen", "Gungahlin", "Tuggeranong", "Woden Valley", "Molonglo Valley"],
    intro: "Canberra has frosty winters, hot summers and big swings between day and night temperatures. A home here has to handle both extremes well.",
    climate: [
      ["Frosty winters", "Winter mornings are regularly below freezing. Insulation, glazing and airtightness make a large difference to comfort."],
      ["Hot, dry summers", "Summer days can be very hot. Shading to the north and west and automated blinds help keep the heat out."],
      ["Bushland edges", "Suburbs on the edge of the city sit beside bushland, and some blocks are bushfire-prone. Check how your block is mapped."],
    ],
    smart: "Heating and cooling schedules, automated blinds that follow the sun and solar with a battery are common choices. Many households also plan for EV charging.",
  },
  {
    id: "northern-territory", name: "Northern Territory", short: "NT",
    places: ["Darwin", "Palmerston", "Katherine", "Alice Springs", "Tennant Creek", "Nhulunbuy"],
    intro: "The Northern Territory has a tropical Top End with wet and dry seasons, and a desert centre with hot days and cold winter nights. The two need quite different homes.",
    climate: [
      ["Tropical Top End", "Darwin and the Top End are hot and humid, with a heavy wet season. Shade, airflow, fans and covered outdoor areas are essential."],
      ["Cyclone region", "The northern coast is in a cyclone region, which affects how a home is engineered and tied down. Confirm the wind rating for your site."],
      ["Desert centre", "Around Alice Springs, summer days are very hot and winter nights are cold, so insulation works hard in both seasons."],
    ],
    smart: "Solar and battery storage suit the strong sun. Remote monitoring is valuable for homes on remote blocks, and climate zones help manage cooling.",
  },
];

export const guideFaq = (g) => [
  { q: `Does Cube Smart Building service ${g.name}?`, a: `Yes. Cube Smart Building services customers Australia-wide, including ${g.name}. Tell us where your block is and we will talk through delivery and site access.` },
  { q: `Can a modular home be designed for the ${g.short} climate?`, a: "Yes. Insulation, glazing, shading and exterior finishes are chosen to suit your site. Final plans are drawn for your block and its conditions." },
  { q: `What approvals does a modular home need in ${g.short}?`, a: "Approval requirements differ between states and councils and change over time. Check with your local council or a building certifier for what applies to your block." },
  { q: "Can smart systems be added to an existing home?", a: "Yes. Automation, security, networking and energy systems can be added to an existing home as well as built into a new modular one." },
];
