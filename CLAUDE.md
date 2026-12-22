# iptvnorge4k.vip: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand: **IPTV Norge 4K** (owner, Dec 21 2026; brand research in seo-keywords.md). Use exactly that spelling everywhere, and as the <Brand> argument of qa-check (with --title-brand-optional, see below).
- Domain: **iptvnorge4k.vip**. Canonical URL: **https://www.iptvnorge4k.vip** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-21 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip**, from the owner's real library (images\posters and the movie/series images of images\, Owner's rule 6), copied and re-encoded; no poster grid.
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Main session assignments (Dec 21 2026, owner approved the plan)
- **Language:** Norwegian Bokmål only, `<html lang="nb-NO">`, og:locale nb_NO, native wording (not translated English), "du" form. Rules: MARKETING-DNA.md "Norway sites". Prices "kr 299" (never "299 kr", never NOK/€/$ in visible text), thousands with a space ("40 000 kanaler", "kr 1 439"), decimals with a comma, dates "21. desember 2026". Fonts must carry æ ø å.
- **Stack:** Next.js 16.5.3, React 19.3.1 (checked Dec 21 2026), JavaScript, App Router, static export, trailingSlash. Start from C:\pr\aagent atoumiotn\bases\photo-hero-base (technical skeleton only; own class prefix `nq-`, own components, order, palette, fonts, copy, schema wording, image names).
- **Prices (NOK, owner approved):** 1 skjerm 3 mnd kr 299 / 6 mnd kr 499 / 12 mnd kr 799; 2 skjermer kr 539 / kr 899 / kr 1 439; 3 skjermer kr 749 / kr 1 249 / kr 1 999. Per month (1 skjerm): kr 100 / kr 83 / kr 67 (rounded, the same on cards and in text). No 1-month plan. Why: Norwegian NOK median of 7 sellers is 299 / 549 / 899 (price-research.md); we equal it on 3 months and sit about 10 % under on 6 and 12; 2 screens = 2 × 1 screen − 10 %; 3 screens = 2.5 × 1 screen (owner chose 2.5×, never below 2×). Every price in the Product/Offer schema must be visible on the page without a click: show all 9 prices in the page text (e.g. a small "alle priser" table under the cards) or keep the schema to what is visible.
- **Service facts (real, owner confirmed):** 40 000+ kanaler, 200 000+ filmer og serier (VOD), 4K/FHD, EPG, Xtream/M3U, 24/7 hjelp på WhatsApp, **gratis prøve** on request via WhatsApp, **5 dagers refusjon** for unresolved technical problems. The owner confirmed every channel covered is in the channel list: NRK1/2/3, TV 2 Direkte / TV 2 Sport, V Sport, Eurosport Norge, TV3, Discovery and the others planned. Sport and channel pages say where an event normally airs in Norway (rights holder, dated and sourced) and that these channels are in the channel list; never "official", "offisiell", "partner", "lisensiert", "lovlig", never imply permission from a broadcaster or league.
- **Pages (38, owner approved):** exactly as keyword-map.md, chess dropped; F1 on hold (build /sport/formel-1/ only if a Norwegian rights holder is verified with a source on the build day, else leave it out and say so). Blog post count (owner exception, Dec 21 2026): 7
- **Title brand:** optional (owner: "brand once at most"). The home title carries the brand ("IPTV Norge 4K" contains the focus keyword "IPTV Norge"); inner titles leave the brand out; every meta still starts with "IPTV Norge 4K". Run qa-check with `--title-brand-optional`.
- **Theme:** DARK. Page #0B1020 (navy-black), alt section #111A30, text #EEF1F6, main **Norwegian red** #D7263D (buttons with white text, check AA), small accent snow/ice #A9C7E8, thin rules. Fonts: Archivo (headings, variable: no weight array; use its width axis for the big condensed headline) + Hanken Grotesk (body, variable). No glow, no neon.
- **Hero (Owner's rule 7, DESIGN-ARCHETYPES row 8): type B, short background video.** Full-bleed, text + 2 buttons LEFT, big bold condensed headline, facts row; thin top announcement bar with one real fact (gratis prøve via WhatsApp). Media: the library has no winter or Norwegian scene (checked by the main session), so a real Pexels video (free licence): cross-country skiers or biathlon on a floodlit track at night, or snow over a floodlit stadium; no people's faces close up, no logos. Muted, loop, playsinline, preload="none", under 1.5 MB (H.264 MP4, ~720p, 8-12 s; transcode with the npm package ffmpeg-static installed in YOUR SCRATCHPAD folder, not in the project), poster = WebP still from the video (hero < 150 KB) = the LCP element; the video source is attached only after load (requestIdleCallback), not on Save-Data or 2G/3G, never under prefers-reduced-motion (poster only). Note the Pexels URL in image-sources.md and hero-used.md (reserve at once, check no other site used the same video or shoot).
- **Creative signature:** (1) the video hero above; (2) React ViewTransition on the sport finder results (signature element). Progressive only.
- **Port:** 3120.
- **Search Console:** verified by fiskaahraman@gmail.com; fiskaousama@gmail.com is added as Owner automatically (search-console-owners.md).

## Marketing DNA
- Audience: Norwegian sports viewers (fotball every weekend, vintersport in winter) who pay for several services to follow one season (Viaplay/V Sport, TV 2 Play, a Telia or Altibox TV package), plus families who want the same TV at the hytte.
- Promise + proof: all the sport you follow in one subscription, from kr 67 a month on 12 months, and an honest answer to "hvor går kampen?" (proof: sport pages with the rights holder and dated events, each sourced; the price list; trial first).
- Enemy: stacking Viaplay Total + TV 2 Play + a TV box fee to follow one season, and sellers that hide prices in euros.
- Levers: completeness (one list for every sport), anchoring on the visitor's own monthly total, clarity (dated, sourced facts), risk reversal (gratis prøve + 5 dagers refusjon).
- Framework: PAS (problem: one subscription per sport) with comparison tables as the secondary framework.
- Voice: calm Norwegian sports editor. Rules: numbers and dates before adjectives; name the channel and the date; short sentences, du-form, no hype ("best i verden", "rå", "episk" never). Example lines: "Eliteserien går på TV 2. Slik ser du kampene på én app." "Sjekk farten din før VM-helgen, ikke under."
- Offer framing: 12 måneder kr 799 (kr 67/mnd) as the main offer, gratis prøve first, 5 dagers refusjon.
- Signature conversion element: **Sportsfinner "Hvor går kampen?"**: pick a sport or league -> where it normally airs in Norway (rights holder, from research-notes), the next verified dates, the channel group in our list, and a WhatsApp button prefilled "Hei! Jeg vil teste [sport] før jeg betaler." On home (teaser) and /sport/ (full). Data only from research-notes with sources; an UNVERIFIED fact is left out.
- CTA style: calm and direct: "Prøv gratis først", "Se prisene", "Finn kampen"; one primary per section.
- Content angle: sport first (Eliteserien, Premier League, Champions League, vintersport, håndball), the Norwegian channels, the Telia/Get box alternative, the hytte.
- Visual mood: floodlit night sport in winter: navy-black, Norwegian red, snow white; Archivo condensed headlines + Hanken Grotesk.
- Snippet flavour: sport-and-date-led and price-led ("kr 799 for 12 måneder", "Eliteserien 2027").
- Content formats (field M): sport hubs with date tables, channel pages with "what airs here" tables, device step lists with real menu names, comparison tables (IPTV vs Telia/Altibox), troubleshooting matrices, short FAQs per page. Home order: hero -> priser -> sportsfinner -> kanaler -> enheter -> hvorfor oss -> FAQ -> CTA. Intro style: a dated fact first ("Eliteserien 2027 starter …" only if verified), then the answer.
- Title pattern (MARKETING-DNA §6): home "IPTV Norge 4K | <price or trial hook>"; inner "<K>: <sport/date or number hook>" without the brand (e.g. "Eliteserien på IPTV: alle kampene i 2027-sesongen"); one separator style: ":" inside, "|" only on the home title; meta opens "IPTV Norge 4K …" with the keyword once, a number and a call to action.

## Builder notes (Dec 21-22 2026)
- Signature: hero type B video (poster is LCP, video attached after load, off on Save-Data / slow network / reduced motion) + "Hvor går kampen?" SportFinder with React ViewTransition.
- 39 indexable pages + 3 noindex legal pages; 7 blog posts (owner exception). Link anchors: exact focus keyword used once per target, variants elsewhere (src/lib/content.js).
- Helper: scripts/docs.mjs regenerates snippets.md and internal-links.md from the build.

## Deployment: Vercel by CLI file upload (owner, Dec 22 2026)
- **How it was deployed:** with the Vercel token by file upload, NOT through the Git integration. The Vercel GitHub login connection was missing ("add a Login Connection to your GitHub account first").
- **The Vercel project has no Git link.** A push to GitHub does NOT deploy. The code stays on GitHub as usual.
- **Every future update:**
  1. Rebuild and pass all gates.
  2. Commit and push to GitHub.
  3. Deploy from the pipeline folder: `node scripts/vercel-deploy.mjs <folder> --files --redeploy` (uploads out/ as a new production deployment; domains and DNS stay as set).
- **Until when:** keep doing this until the owner reconnects GitHub in Vercel and the project is linked to its repo.
