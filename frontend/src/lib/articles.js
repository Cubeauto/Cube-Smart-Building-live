// Blog articles kept in GitHub. They go live when this file is merged, with no Admin sign-in, and sit on /blog
// beside the articles added through Admin > Blog. Newest last; each id is the article's address, /blog/<id>.
// Body is markdown: "## " for headings, no H1. Keep prices, rebates, timeframes and licence numbers out.
export const ARTICLES = [
  {
    id: "abb-free-home-explained",
    title: "What is ABB free@home, and what can it control in your home?",
    meta_title: "What Is ABB free@home? What It Controls",
    meta_description: "ABB free@home puts lights, blinds, climate, intercom and scenes in one app and on your wall switches. What it controls, wired or wireless, and who it suits.",
    excerpt: "ABB free@home links your lights, blinds, climate and door intercom into one system you control from wall switches, an app or your voice.",
    keywords: ["ABB free@home", "ABB free@home installer", "home automation Gold Coast", "smart home Brisbane", "smart lighting", "automated blinds"],
    cover: "/images/abb-room-controller.webp",
    published_at: "2027-01-01T13:00:00+10:00",
    body: `ABB free@home is a home automation system that links your lights, blinds, heating and cooling, and door intercom, so you can run them from wall switches, a touch panel, your phone or your voice. It suits new builds and existing homes, because it comes in a wired version, a wireless version, or a mix of both. For most families, it means fewer switches, rooms that set themselves up, and one app in place of five.

## What ABB free@home can control

One system covers the things you use every day:

- **Lighting:** on, off and dimming, room by room or for the whole house.
- **Blinds and curtains:** open with the morning sun, close on hot afternoons.
- **Heating and cooling:** zones and schedules, so empty rooms aren't cooled.
- **Door intercom:** see and talk to visitors from a panel or your phone.
- **Scenes:** one button sets several things at once, such as "Movie", "Goodnight" or "Leaving home".

Because everything sits on one system, a single tap can dim the lights, close the blinds and lock up together. That is the real difference from buying separate smart gadgets that each need their own app.

## Wired or wireless: which version fits your home?

**Wired** suits a new build or a major renovation. A thin control cable runs to switches and devices while the walls are open, which gives the most reliable result and the neatest finish.

**Wireless** suits an existing home. Devices talk by radio, so there is far less cutting into walls and ceilings, and most rooms can be done with little disruption.

Many homes use both: wired in the rooms being renovated, wireless everywhere else. Your installer will look at the home and the rooms you care about most before suggesting one.

## How you control it day to day

- **Wall switches and touch panels,** so guests and kids can still just press a button.
- **The ABB free@home app** on your phone or tablet, at home or away.
- **Voice control** through popular assistants such as Amazon Alexa. Check the current list of supported assistants when you plan.
- **Timers and sensors** that act on their own, for example lights that come on at dusk.

Good automation is mostly invisible. If you find yourself opening the app all day, the scenes need another look.

## Who ABB free@home suits

- **Homeowners** who want to upgrade lighting, blinds and climate without rebuilding.
- **People building new** who want the home ready for automation from day one.
- **Builders and developers** who want one system across many homes that buyers can grow over time.
- **Holiday homes and units** on the Gold Coast, where checking and setting things from away is useful.

On the Gold Coast, one family home linked ABB free@home with their appliances and solar, so lighting, blinds, climate and entertainment all run from one app. You can see more projects in our [portfolio](/portfolio).

## How to plan an ABB free@home system

1. **List what annoys you now,** such as too many switches, hot rooms, or blinds you never open.
2. **Pick the rooms that matter most:** usually the living area, main bedroom and entry.
3. **Decide on wired, wireless or both,** based on whether walls will be open.
4. **Plan a few scenes** around how your household actually lives.
5. **Leave room to grow.** Start with lighting and add blinds, climate or security later.

## Next step

If you're in Brisbane or on the Gold Coast, or building anywhere in Australia, Cube Smart Building can design and install ABB free@home for your home. See what's included on our [home automation page](/services/automation), read about [smart homes on the Gold Coast](/smart-home/gold-coast), or ask us for a quote.`,
    faq: [
      { q: "Can ABB free@home be added to an existing home?", a: "Yes. The wireless version is made for existing homes and needs little work in walls and ceilings. An installer will check your home before recommending it." },
      { q: "Do I need the internet for it to work?", a: "Switches, scenes and timers run inside the home. The internet is needed for control from away and for voice assistants." },
      { q: "Can I start small and add more later?", a: "Yes. Many homes start with lighting in the main rooms, then add blinds, climate or intercom as budget allows." },
      { q: "How much does ABB free@home cost?", a: "It depends on the size of the home, the number of rooms and the devices you choose. Ask for a quote based on your plans." },
    ],
  },
];

export const fileArticle = (id) => ARTICLES.find((a) => a.id === id) ?? null;

// Adds the GitHub articles to a list from the backend, newest first. A backend article with the same id wins.
export const withFileArticles = (items = []) => {
  const ids = new Set(items.map((p) => p.id));
  return [...items, ...ARTICLES.filter((a) => !ids.has(a.id))]
    .sort((a, b) => new Date(b.published_at || 0) - new Date(a.published_at || 0));
};
