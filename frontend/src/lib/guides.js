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
    id: "australian-capital-territory", name: "Australian Capital Territory", in: "in the", short: "ACT",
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
    id: "northern-territory", name: "Northern Territory", in: "in the", short: "NT",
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

// City guides use the same page as the state guides.
export const CITIES = [
  {
    id: "sydney", name: "Sydney", short: "Sydney", city: true, state: "new-south-wales",
    places: ["Northern Beaches", "Hills District", "Western Sydney", "Sutherland Shire", "Inner West", "Central Coast"],
    intro: "Sydney is humid and mild near the coast and noticeably hotter in the west. Blocks are often tight or sloping, so access and planning matter from the start.",
    climate: [
      ["Coast versus the west", "Coastal suburbs get sea breezes and salt air, while Western Sydney sees much hotter summer days. Shading and glazing choices change between the two."],
      ["Tight and sloping blocks", "Many blocks have narrow access or a slope. Delivery route and crane access for modules should be checked before a design is chosen."],
      ["Bushland edges", "Suburbs beside bushland can be mapped as bushfire-prone, which affects materials. Check how your block is mapped early."],
    ],
    smart: "Automated blinds and zoned cooling suit hot western suburbs. Solar with a battery, cameras and intercom are common additions across the city.",
  },
  {
    id: "melbourne", name: "Melbourne", short: "Melbourne", city: true, state: "victoria",
    places: ["Bayside", "Eastern suburbs", "Western suburbs", "Northern suburbs", "Mornington Peninsula", "Geelong"],
    intro: "Melbourne has cool winters and weather that changes quickly. Staying warm efficiently is usually the first priority for a new home.",
    climate: [
      ["Cool winters", "Heating runs for much of the year, so insulation, glazing and a well-sealed home make the biggest difference to comfort."],
      ["Changeable weather", "Conditions swing within a day. Automation that reacts to temperature and sun keeps rooms steady without constant adjusting."],
      ["Growth areas", "New estates in the outer suburbs often have their own design guidelines. Check them before settling on a facade."],
    ],
    smart: "Room-by-room heating schedules, automated blinds for winter sun and energy monitoring are popular, along with solar for all-electric homes.",
  },
  {
    id: "brisbane", name: "Brisbane", short: "Brisbane", city: true, state: "queensland",
    places: ["North Brisbane", "Southside", "Bayside", "Ipswich", "Logan", "Moreton Bay"],
    intro: "Brisbane is warm and humid with summer storms. Homes are planned around shade, airflow and outdoor living.",
    climate: [
      ["Heat and humidity", "Shading, cross-ventilation and ceiling fans do much of the work before air conditioning is needed."],
      ["Storms and flooding", "Summer storms are common and some blocks are flood-mapped. Check council mapping before choosing a design and floor level."],
      ["Sloping blocks", "Many Brisbane blocks slope. Footings and module delivery access should be looked at early."],
    ],
    smart: "With plenty of sun, solar and battery systems are widely used. Automated blinds and cooling zones keep the home comfortable, and surge protection is worth discussing.",
  },
  {
    id: "perth", name: "Perth", short: "Perth", city: true, state: "western-australia",
    places: ["Northern suburbs", "Southern suburbs", "Swan Valley", "Fremantle", "Mandurah", "Perth Hills"],
    intro: "Perth has hot, dry summers, mild winters and a cooling afternoon sea breeze. Sun and shade shape most design decisions.",
    climate: [
      ["Hot, dry summers", "Shading to the north and west, good insulation and ventilation keep the home comfortable through long summers."],
      ["Sandy coastal sites", "Many blocks are on sand and close to the coast. Footings and exterior finishes should suit the site and the salt air."],
      ["Bushfire-prone hills", "The Perth Hills and bushland edges can be mapped as bushfire-prone. Check your block before choosing materials."],
    ],
    smart: "Strong sunshine suits solar and battery storage. Automated blinds, zoned cooling and EV charging are common choices.",
  },
  {
    id: "adelaide", name: "Adelaide", short: "Adelaide", city: true, state: "south-australia",
    places: ["Northern suburbs", "Southern suburbs", "Eastern suburbs", "Adelaide Hills", "Barossa Valley", "Fleurieu Peninsula"],
    intro: "Adelaide has hot, dry summers with regular heatwaves and cool winters. A home here has to cope with both.",
    climate: [
      ["Summer heatwaves", "Runs of very hot days are common. Shading, insulation and cooling the home ahead of the peak all help."],
      ["Cooler hills", "The Adelaide Hills are cooler and wetter than the plains, so heating and glazing matter more there."],
      ["Bushland edges", "Suburbs beside bushland can be mapped as bushfire-prone, which affects materials. Check how your block is mapped early."],
    ],
    smart: "Solar with a battery, energy monitoring and automated blinds fit well. Scenes that pre-cool the home before a hot afternoon are a simple addition.",
  },
  {
    id: "gold-coast", name: "Gold Coast", in: "on the", short: "Gold Coast", city: true, state: "queensland",
    places: ["Southport", "Burleigh Heads", "Coomera", "Robina", "Hinterland", "Tweed Heads"],
    intro: "The Gold Coast is where Cube began. It is warm and humid, with salt air near the beaches and cooler, wetter hinterland behind.",
    climate: [
      ["Salt air near the beach", "Close to the ocean, exterior finishes and fixings need to cope with salt. Ask about suitable cladding and roofing."],
      ["Heat, humidity and storms", "Shade, airflow and covered outdoor areas matter, and summer storms are part of life."],
      ["Canal and hinterland blocks", "Waterfront and sloping hinterland blocks each have their own access and footing needs to check early."],
    ],
    smart: "Solar and battery systems, cameras, intercom and automated blinds are popular, with remote monitoring for holiday homes.",
  },
  {
    id: "hobart", name: "Hobart", short: "Hobart", city: true, state: "tasmania",
    places: ["Eastern Shore", "Kingborough", "Glenorchy", "Sorell", "Huon Valley", "Derwent Valley"],
    intro: "Hobart is the coolest capital, with cold winters and many hillside blocks. Warmth and weather-tightness come first.",
    climate: [
      ["Cold winters", "Heating is used for much of the year. High insulation levels, good glazing and a well-sealed home pay off."],
      ["Hillside blocks", "Many blocks are steep. Access for module delivery and the type of footings should be checked early."],
      ["Wind and bushland", "Exposed sites see strong winds and some are bushfire-prone. Check how your block is mapped."],
    ],
    smart: "Room-by-room heating control, schedules that warm the home before you arrive and energy monitoring are the most asked-for features.",
  },
  {
    id: "darwin", name: "Darwin", short: "Darwin", city: true, state: "northern-territory",
    places: ["Palmerston", "Northern suburbs", "Howard Springs", "Humpty Doo", "Litchfield", "Katherine"],
    intro: "Darwin is tropical, with a hot, humid wet season and a dry season. Homes are designed for shade, airflow and cyclones.",
    climate: [
      ["Wet and dry seasons", "Heavy rain and humidity in the wet season make shade, airflow, fans and covered outdoor areas essential."],
      ["Cyclone region", "Darwin is in a cyclone region, which affects how a home is engineered and tied down. Confirm the wind rating for your site."],
      ["Rural blocks", "Larger rural blocks around Darwin may need their own services planned, such as water and wastewater."],
    ],
    smart: "Solar and battery storage suit the strong sun. Cooling zones and remote monitoring are useful, especially on rural blocks.",
  },
];

export const guideFaq = (g) => [
  { q: `Does Cube Smart Building service ${g.in ? "the " : ""}${g.name}?`, a: `Yes. Cube Smart Building services customers Australia-wide, including ${g.in ? "the " : ""}${g.name}. Tell us where your block is and we will talk through delivery and site access.` },
  { q: `Can a modular home be designed for the ${g.short} climate?`, a: "Yes. Insulation, glazing, shading and exterior finishes are chosen to suit your site. Final plans are drawn for your block and its conditions." },
  { q: `What approvals does a modular home need ${g.in ?? "in"} ${g.short}?`, a: "Approval requirements differ between states and councils and change over time. Check with your local council or a building certifier for what applies to your block." },
  { q: "Can smart systems be added to an existing home?", a: "Yes. Automation, security, networking and energy systems can be added to an existing home as well as built into a new modular one." },
];
