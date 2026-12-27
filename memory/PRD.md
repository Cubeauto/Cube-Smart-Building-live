# PRD — Cube Smart Building Group

## Original problem statement
Cube Smart Building Group Pty Ltd will provide smart building with all services ABB Free@home, Security, Networking and Energy solar and battey. Main focus will b modular Building https://gsmodular.com/single-double-storey-home/ from this site will be modular single and double story with Smart devices

User choices: own homes (stock images until own photos), quote/enquiry form + online package builder + consultation booking, email alert + admin page, style = blend of dark high-tech / light architectural / bold corporate, contact & socials from cubeautomation.com.au, admin + alert email 101@cubeautomation.com.au.

## Architecture
- React (CRA) + framer-motion + lenis + Tailwind; FastAPI + MongoDB.
- Auth: Emergent-managed Clerk; admin = verified email in ADMIN_EMAIL (cached in `admins` collection).
- Email: Emergent managed email (Resend) — alert to ADMIN_EMAIL on every enquiry (background task).
- API: POST /api/enquiries (public, rate-limited, kinds quote|build|booking), GET /api/me, GET /api/admin/enquiries, PATCH /api/admin/enquiries/{id}.

## Personas
- Home buyers anywhere in Australia looking for smart modular homes.
- Cube admin/sales staff managing enquiries.

## Implemented (2026-12-17)
- Landing: kinetic masked hero + 3D tilt visual, marquee, homes showcase (single/double filter, 4 sample models), smart systems bento (interactive ABB scene demo), process timeline, package builder (home → free@home level → add-ons → contact), consultation booking + quote tabs, footer with contacts/socials.
- Original SVG cube logo + favicon.
- /admin: stats, filters, status updates, CSV export. /sign-in, /sign-up.

## Iteration 14 (2026-12-18)
- Before/after drag slider on project pages (project fields before_photo/after_photo, uploaded in admin editor).
- Enquiries from a project page carry `source_project` ("Enquiring about: X" note on the form, shown in admin list, CSV and both emails).
- Share previews: GET /api/share/portfolio/{id} serves OG/Twitter tags (title, summary, cover photo) then redirects to /portfolio/{id}; project pages have WhatsApp / Facebook / Copy link buttons using that URL.
- Reviews: admin can add real quotes per project; none added yet (waiting on owner's real quotes).

## Iteration 13 (2026-12-18)
- Portfolio moved to MongoDB `projects` (seeded once from backend/portfolio_seed.py; fields: title, category, location, summary, systems[], photos[], review{quote,name}, homepage, published, order, archived soft-delete).
- Public API: GET /api/projects[?homepage=true], GET /api/projects/{id}, GET /api/portfolio/files/{path}. Admin API: GET/POST /api/admin/projects, PUT/DELETE /api/admin/projects/{id}, POST /api/admin/uploads (Emergent Object Storage, backend/storage.py).
- Home page "Recent projects" strip (max 3, chosen in admin), project detail pages /portfolio/:id with gallery, systems installed, optional real customer review.
- Admin: new "Portfolio projects" tab to add/edit/hide/remove projects, upload photos, set cover, add reviews, choose home-page favourites.
- Tests: backend/tests/test_portfolio.py.

## Iteration 12 (2026-12-18)
- New /portfolio page (src/pages/Portfolio.jsx, data in src/lib/portfolio.js): 18 real projects copied from cubeautomation.com.au/portfolio, images saved in /public/portfolio. Civil, hoist and electrical items excluded; duplicate chandelier merged; "Cube Automation" wording dropped. Featured project, category filters, lightbox, enquiry CTA. Linked from nav + footer.

## Iteration 11 (2026-12-18)
- Removed the word "electrical/electricians" from all site copy (systems tile → "Wall touch panels", About → "licensed installers", Audiences, marquee, process stage items reworded).

## Iteration 10 (2026-12-18) — review fixes
- Photos: hero is now an AI-generated Australian single-storey modular home (video removed); Monolith 60/120 images replaced with AI single-storey Australian homes (illustrative, not real Cube jobs).
- Contact: "Phone line answered 24/7" + "Office: Mon–Fri 8–5" labelled separately. Name unified to "Cube Smart Building" (no "Cube Automation" in copy).
- Merged SmartBento + ABB sections into one SmartSystems section (12 system tiles incl. electrical, motorised blinds, multi-room music; ABB intro, ecosystem, OneTouch lightbox, works-with strip).
- New Audiences section (new build / upgrade existing home / builders & developers) and About ("Who we are" + trust cards with bracketed placeholders: licence no., ABB partner status, warranty, projects & reviews).
- One short Enquiry form replaces both forms (type pills, call back vs consultation with date/time, optional package attach). Builder no longer locked; "Continue to enquiry". Backend: project_type field.
- Readability: no outline headings, mono labels min 12px with less letter-spacing, section numbers removed. Reveal animations no longer fade from blank. Footer Admin link removed; footer/nav links updated (Upgrades, About, Contact).
- Removed unverified "90% built in factory" / "~10 days per module" hero stats.
- Placeholders awaiting user: real project photos, licence no., ABB partner status, warranty, reviews; confirm 101@cubeautomation.com.au and 24/7 phone claim.

## Iteration 9 (2026-12-18)
- User colour plan applied: orange #F26A1B (buttons/highlights only; logo orange recoloured to the exact same value), charcoal #1A1A1A (header, footer, hero video overlay, ABB Smart Home section, detail-page smart systems + CTA block), warm white #FAFAF8 page backgrounds, light grey #EDEDED cards/lines, text #111111 / #5F6368.
- Light theme for admin, sign-in (Clerk), toasts; brochure PDF + emails updated. Header now solid charcoal.

## Iteration 8 (2026-12-18)
- Replaced the 5-step process with cubesmartbuilding.com.au's "Eight stages, one coordinated build." (ProcessStages.jsx): 8-stage accordion (Design & Approvals → Finishes & Commissioning) with full item lists, sticky intro + parallax steel-fabrication image (saved /public/process-steel.jpg). Old Process.jsx removed.

## Iteration 7 (2026-12-18)
- Added "ABB Smart Home — Everything connected in one app" section (AbbSmartHome.jsx, after SmartBento) copied from cubesmartbuilding.com.au: ABB logo, copy, 8 control ticks, ecosystem diagram, OneTouch panel with tap-to-enlarge lightbox, "Works with" partner marquee, 12 feature tiles. Images saved to /public/abb.

## Iteration 6 (2026-12-18)
- New official logo (orange #F56801 + black, "Cube Smart Building Group"): background removed; dark-site version has black cube tiles turned white (cube-logo.png), original colours kept in cube-logo-light.png; favicon from the CB mark. Logo enlarged (nav h-12/sm:h-14, nav 84px; footer h-20).
- Whole site accent switched lime → logo orange #F56801 (black #0A0A0C / #161618, light #F4F4F5); brochure PDF + customer email updated.

## Iteration 5 (2026-12-17)
- Matched cubesmartbuilding.com.au: near-black #0A0A0C / #161618 with lime #D4FF00, light #F4F4F5 sections, lime marquee, sharp uppercase buttons; original lime/white logo restored.
- Hero: full-screen background video (hero-building.mp4/webm from cubesmartbuilding.com.au, saved in /public) with scroll parallax + mouse-tilt status chips.
- Brochure PDF + customer email recoloured to black/lime.

## Iteration 4 (2026-12-17)
- Brochure: one-page A4 PDF per home generated in-browser (jsPDF): logo, photo, specs, floor plan(s) with approx room sizes, smart systems, contact footer. Buttons on detail page.
- Approx room sizes (derived from sample layout scaled to home area) on floor plan + room list.
- Customer confirmation email (branded, summary of choices, reply-to = ADMIN_EMAIL) sent on every enquiry alongside the owner alert.
- Waiting on: real floor plan drawings + room sizes from user.

## Iteration 3 (2026-12-17)
- Whole site re-themed to warm architectural white: base #FAF7F2, sand #F1EBE1, stone #E6DFD3, ink #2B2620, timber accent #B0602A (text #9A5220). Logo recoloured timber + charcoal; favicon updated. Clerk + toasts light theme.

## Iteration 2 (2026-12-17)
- Palette changed from black to deep navy (#0A1F3D / #13305A) with cyan accents.
- User's own CUBE logo (background removed) in nav/footer/auth; favicon from its CB mark.
- Home detail pages /homes/:id: hero + specs, indicative SVG floor plan with level tabs, room list, smart systems for the home, configure CTA (/?home=id#builder), other homes.

## Placeholders
- Home model names/sizes/beds/modules and all photos are sample (lib/content.js).

## Backlog
- P1: Real Cube photos & floor plans; per-model detail pages with floor plans.
- P1: Customer confirmation email after enquiry.
- P2: Indicative price ranges in builder (needs real pricing); blog/case studies; SEO.

## Dec 2026 - Tagline
- Brand tagline "Engineered to think. Built to last." applied to hero headline, footer, page title and meta description.

## Dec 2026 - Tagline rollout, switches, quick review
- Tagline added to customer confirmation email header and brochure PDF header.
- Hero tagline reveals in two beats ("Engineered to think." then "Built to last.").
- Two user-supplied ABB switch photos shown in Smart Systems intro, left column beside the OneTouch image.
- Admin Projects: per-row "Add/Edit review" quick dialog (quote + name). Not yet tested under a signed-in admin session.

## Dec 2026 - Floor plan sizes in cm
- Home pages and brochure PDFs show room length x breadth and overall plan length/breadth in mm (derived from placeholder plans; replace with real drawings when supplied).

## Dec 2026 - Typical Australian room sizes
- All four sample plans redrawn on a 600 mm grid with typical Australian room sizes (mm, length x width). Home areas updated to match: 65, 130, 227, 288 m2. Still sample plans, not Cube drawings.

## Dec 2026 - Apex facades
- Apex 220 and Apex 280 photos replaced with AI-generated Australian double-storey facades (illustrative, not real Cube builds).

## Dec 2026 - Facade options and interiors
- Apex 220/280 pages: 3 switchable facade styles (Timber & Charcoal, Coastal White, Brick & Bronze).
- All home pages: living area + main bedroom interior images. All AI-generated illustrations.

## Dec 2026 - Blog, SEO/GEO, footer, more rooms
- Footer: compact (about 295px desktop), CUBE wordmark as background, site links in 2 rows, Blog link. "24/7" removed site-wide, brochure and email.
- Blog: /blog and /blog/:id public pages (published only). backend/blog.py. AI drafts (claude-sonnet-5-5 via Emergent LLM key) saved as DRAFT; admin approves in Admin > Blog (edit, publish, hide, remove, write own, pause weekly drafts, write-now with optional topic). Admin emailed when a draft is ready.
- Weekly cron: .emergent/crons.yml -> POST /api/cron/blog-draft (Mon 9am Australia/Sydney, WEBHOOK_CRON_SECRET bearer, idempotent by run id).
- SEO/GEO: static head (title, description, OG, Twitter, geo AU, en-AU), JSON-LD HomeAndConstructionBusiness (areaServed Australia; no phone/email/sameAs until confirmed), noscript fallback, robots.txt with AI crawler group, llms.txt, dynamic /api/sitemap.xml, per-page titles via src/lib/seo.js, BlogPosting + FAQPage JSON-LD on articles.
- Pending production domain: canonical, og:url, Sitemap line in robots.txt.
- Home pages: 5 interior images each (living, bedroom, kitchen, bathroom, alfresco); all four homes have 3 facade styles. All AI-generated illustrations.
- Tests: backend/tests/test_blog.py, test_portfolio.py (soft-delete cleanup only).

- Post-review fixes: admin allow-list re-checked every 10 min; blog "writing" lock self-clears after 5 min and is claimed atomically; builder "Continue to enquiry" now sends the shown package.

- Home page: BlogStrip (3 latest published articles, hidden when none) after About. Footer site links: smaller single-line text, even spacing.

- Nav: Blog added, Portfolio removed (still in footer). Footer: Who we are and "Servicing Australia-wide" removed, "Blog admin" link (/admin?tab=blog). Display email now 101@cubesmartbuilding.com.au (ADMIN_EMAIL env unchanged). Article share buttons + /api/share/blog/{id} preview page.

- Facade choice carries from home page -> builder (facade pills, summary image) -> enquiry (facade field; admin detail, CSV, alert + customer emails). Related articles ("Keep reading", 2) on posts. Alerts/blog notices go to NOTIFY_EMAIL (backend/.env); ADMIN_EMAIL still controls admin sign-in only. Fixed crash on builder "Continue to enquiry".

- State guides: /guides + /guides/:id for 8 states/territories (frontend/src/lib/guides.js, pages/Guides.jsx), Service + FAQPage JSON-LD, in sitemap, llms.txt and footer. General climate/planning content only, no rules/prices.
- Admin enquiries: "Reply by email" button (mailto with customer package prefilled).

- Modular Homes is now its own page (/modular-homes, pages/ModularHomes.jsx) linked from header/footer; homes grid removed from the home page (builder on home still lists homes).

- Home page refocused on smart building: centred hero with 4 service tiles (automation, security, networking, energy), all section headers centred, process/about/enquiry single-column centred. Default SEO title/description now smart-building first.

- Service pages /services/{automation,security,networking,energy} (lib/services.js, pages/Service.jsx) opened by hero tiles; HomesTeaser row on home page.

- Header menu: Home, Modular Home, Automation, Security, Networking, Energy, Contact. Footer holds the rest (Smart systems, Upgrades, Process, Build your package, Portfolio, Blog, State guides, About).

- Socials component (Cube Automation Facebook/Instagram/LinkedIn/YouTube) shown in footer, contact section and mobile menu.

- Header shows social icons on wide desktops (>=1536px). "Read our Google reviews" button (CONTACT.reviewsHref, Google search for "Cube Smart Building Group" as supplied by user, without the masked panel ids) in footer, contact section and mobile menu.

- Social icons removed from header; footer icons larger in each network brand colour.

- Google business page is now a 5th icon in the Socials row (reviews pill removed); footer brand icons reduced to 36px.

- Automation service page header plays the Cube Automation home banner video (hot-linked from cubeautomation.com.au/public/front/video/Cube-N.mp4, 21 MB).

- About Us page (/about, pages/About.jsx) with the user-supplied 2020 / 2024 / Now story timeline; linked from footer and the home "Who we are" section.

- Modular Homes page: home banner video from cubesmartbuilding.com.au (copied to frontend/public/hero-building.{webm,mp4}) shown as a banner under the heading; page colours unchanged.

- Modular Homes page: video is now the full-width header with the original site text over it (Smart. Modular. Sustainable. + line); page heading and points sit below in the light scheme.

- Modular Homes hero: "Sustainable"/"controlled factory environment" replaced by user-stated 95% factory / 5% on site split.

- Construction method message (95% factory / 5% on site, user-stated) applied with varied wording: home hero, who-we-help, homes teaser, process (heading, intro, per-stage Planning/Factory/On site tags, stages 02/03/08 reworded), Modular Homes hero/points/intro, home detail, WA guide, llms.txt, blog AI prompt.

- Modular Homes page: BuildCompare section (traditional site build vs Cube 95% factory method), general statements only.

- BuildCompare: build time row added (user figures: typical 12 months, modular 5 months start to finish).

- Modular Homes page: BuildTimeline (indicative program from user screenshot; stage 8 = 4 wks, total ~25 weeks).

- Modular Homes page: HomeTypeCompare (Container / Metal Frame / Modular; user-supplied indicative costs, build times, sizes). 5-month wording kept alongside ~25 week timeline at user request.

- Automation service page: ABB "Everything connected in one app" block (AbbIntro, shared with home page) under the video header.

- Service pages: tab selector removed from banners. Security page: user banner image (Ajax + NYX), content rewritten for Ajax wireless alarm and NYX 24-hour colour CCTV / PTZ, custom SEO title/description, llms.txt line.

- Networking page: user banner image (UniFi WiFi 6), full width under header. Page copy not yet rewritten for UniFi.

- Energy page: user banner image (solar + Sigenergy battery), full width under header. Page copy not yet rewritten for Sigenergy.

- GEO FAQs: each service page now has 6-7 questions (FAQPage JSON-LD), Modular Homes page has 7 (MODULAR_FAQ + JSON-LD). Mentions UniFi and Sigenergy per user banners.

- Sitewide SEO/GEO pass: per-page keywords meta (page phrases + Australia-wide base set), canonical + og:url set at runtime, Australia-wide in titles/descriptions, service seoTitle/description/keywords for all four, home JSON-LD with all states, knowsAbout brands and OfferCatalog, llms.txt service area + products.

## Dec 2026 - Chat, cities, home FAQ, networking rewrite
- 24hr AI chat widget on all public pages (components/site/ChatWidget.jsx, backend/chat.py POST /api/chat, session_id multi-turn stored in chat_messages, 20-turn cap, per-IP rate limit, claude-sonnet-5-5 via Emergent LLM key). Not shown on admin/sign-in. Transcripts not yet visible in admin.
- City guides (Sydney, Melbourne, Brisbane, Perth, Adelaide, Gold Coast, Hobart, Darwin) at /guides/:id, listed on /guides, sitemap, llms.txt.
- Home page FAQ (8 questions, FAQPage JSON-LD), footer FAQ link.
- Networking page rewritten around UniFi WiFi 6.

- Admin Chats tab (transcripts, GET /api/admin/chats). Chat "Request a call back" form -> POST /api/chat/lead -> enquiry kind "chat" (email optional) + alert email. Enquiries/chats with archived:true are hidden in admin (used by tests).
- Weekly blog stays draft-for-approval (user confirmed). Blog AI prompt updated with brand names, Australia-wide phrasing and 6 more topics.

- Blog tab: "Publish weekly articles automatically" switch (blog_settings.auto_publish, default off; only cron-written articles with a full body go live; admin emailed). Daily chat summary email: cron daily-chat-summary 8am Sydney -> POST /api/cron/chat-summary (yesterday questions, nothing sent if none). Shared cron check in backend/cron_auth.py.

- Chat box: five numbered topic buttons (Modular Homes, Automation, Security, Networking, Energy), each opening three tappable starter questions (ChatWidget.jsx TOPICS). Blog read counting: POST /api/blog/{id}/view, one row per browser per article in blog_views; weekly Monday email adds a line with 7-day visitor count for the latest published article.

- Admin Blog tab shows "Opened by N visitors" per article (views field on GET /api/admin/blog). Chat opens to the matching topic questions on /modular-homes, /homes/* and /services/* pages.

- Chat nudge bubble ("Questions about <topic>?") above the chat button on service and modular-home pages; dismissed for the session once closed or opened. About Us page removed (route, footer link, sitemap, llms.txt); /about now shows the home page. Home page about section kept.

- Privacy Policy (/privacy) and Terms & Conditions (/terms) pages in pages/Legal.jsx; linked from footer bottom row, chat notice and sitemap. General draft text, not lawyer-reviewed; governing state, ABN and address not stated.

- Cookie notice (components/site/CookieBanner.jsx): Accept all / Essential only, choice in localStorage cube-cookie-choice; analytics (PostHog) and blog view counting only run after Accept. Blog read counts therefore only include visitors who accepted.
