# Awwwards notes for Bytelette and Bin Bonnet

Research date: 22 December 2026. Research only: no app code changed.

- Source: Awwwards Site of the Day list, Honorable Mentions list, category pages (portfolio, typography, animation, interaction, illustration, 3D, dark mode, minimal, ecommerce) and the winner pages themselves.
- 22 winning sites (SOTD or Honorable Mention) were opened live in a browser at 1440 x 900. 6 category nominees were also opened live to cover 3D, illustration and typography.
- Styles below come from the live pages: computed colours, fonts, and counts of canvas, video, animation and transitions.
- Screenshots are in `qa/awwwards/`. Shown at the end of Part 1.
- Brand rules used in Part 2:
  - **Bytelette**: dark warm background (`#130f0c`), v2 colours (amber `#f6ac3c` action, leaf `#55bd8c` done), fonts Gabarito + JetBrains Mono, rounded friendly shapes, big buttons with one lip, leaf-green accent. Headline: "Learn to code, one little byte at a time."
  - **Bin Bonnet**: white and light grey, navy outlines, blue accents, "KEEP IT COVERED".

---

## Part 1: Site notes

### Index of winners visited

| # | Site | Awwwards | Live URL | Award | Score |
|---|------|----------|----------|-------|-------|
| 1 | Autopilot | awwwards.com/sites/autopilot | launch.joinautopilot.com | SOTD, Dec 21 2026 | 7.62 |
| 2 | booleanSequence | awwwards.com/sites/booleansequence | booleansequence.niceunderground.xyz | SOTD, Dec 18 2026 | 7.35 |
| 3 | Quynh Folio | awwwards.com/sites/quynh-folio | quynh.moe | SOTD, Dec 17 2026 | 7.44 |
| 4 | No Mercy Michel | awwwards.com/sites/no-mercy-michel | no.merci-michel.com | SOTD, Dec 16 2026 | 7.45 |
| 5 | The Content Architecture | awwwards.com/sites/the-content-architecture | contentarchitecture.dev | SOTD, Dec 15 2026 | 7.46 |
| 6 | Yogi Suria | awwwards.com/sites/yogi-suria-one-thread | ysuriadesign.co | SOTD, Dec 14 2026 | 7.46 |
| 7 | Fine Acts | awwwards.com/sites/fine-acts | fineacts.co | SOTD, Dec 13 2026 | 7.33 |
| 8 | Ethiack | awwwards.com/sites/ethiack | ethiack.com | SOTD, Dec 12 2026 | 7.33 |
| 9 | Monument | awwwards.com/sites/monument | monument.tv | SOTD, Dec 10 2026 | 7.43 |
| 10 | Continuance | awwwards.com/sites/continuance | continuance.ai | SOTD, Dec 8 2026 | 7.47 |
| 11 | Daddy Yankee | awwwards.com/sites/daddy-yankee | daddyyankee.com | SOTD, Dec 1 2026 | 7.42 |
| 12 | Polpharma Biologics | awwwards.com/sites/polpharma-biologics | polpharmabiologics.com | SOTD, Nov 25 2026 | 7.36 |
| 13 | Agrumea Farm | awwwards.com/sites/agrumea-farm | agrumeafarm.it/en | SOTD, Nov 5 2026 | 7.33 |
| 14 | Brandon Yasin | awwwards.com/sites/brandon-yasin | brandonyasin.com | SOTD, Oct 24 2026 | 7.31 |
| 15 | OFFFForum | awwwards.com/sites/offfforum | offforum.com | SOTD, Oct 16 2026 | 7.33 |
| 16 | Noho | awwwards.com/sites/noho | noho.ink | SOTD, Sep 18 2026 | 7.34 |
| 17 | Cerebrium | awwwards.com/sites/cerebrium | cerebrium.ai | SOTD, Sep 10 2026 | 7.39 |
| 18 | Hear | awwwards.com/sites/hear | hear.ai | Honorable Mention, Mar 15 2026 | HM |
| 19 | Dark Star Labs | awwwards.com/sites/dark-star-labs | darkstarlabs.io | Honorable Mention, Apr 11 2026 | HM |
| 20 | Mode Chocolate | awwwards.com/sites/mode-chocolate | modechocolate.com | Honorable Mention, Apr 14 2023 | HM |
| 21 | Soma Reality | awwwards.com/sites/soma-reality | somareality.com | Honorable Mention, Nov 18 2024 | HM |
| 22 | Cine Casero | awwwards.com/sites/cine-casero | cinecasero.uy | SOTD, Nov 11 2022 | 7.46 |

Category nominees also opened live (not winners, used only for 3D, illustration and typography looks):
Silencio Super Market (`silencio.es/supermarket`), Mimom Portfolio (`mimom.net`), Jammie (`jammie.ai`), amitch.design (`amitchdesign.com`), Birthday Website Maker (`birthdaywebsite.app`).

---

### 1. Autopilot
- **Awwwards:** awwwards.com/sites/autopilot · **Live:** launch.joinautopilot.com
- **Category / awards:** E-commerce, Technology, 3D, Data Visualization. SOTD, Dec 21 2026, 7.62.
- **Background:** near-black `#0d0d0d`, off-white text `#f1f2f3`. Flat colour, no texture. Depth comes from 3D renders and soft shadows (20 shadowed elements).
- **Graphics:** 3D renders and 65 inline SVG marks, 28 images. One canvas. Small caps ticker of stock symbols (NVDA APPL GOOG AMZN TSLA META MSFT).
- **Consistency:** one dark ground everywhere, one type family, the same pill and rounded shapes (121 rounded elements). Step numbers 01 02 03 repeat in each section.
- **Animation:** 81 animated elements, 431 transitions. Lenis smooth scroll, pinned sections and scroll-driven 3D. The page is very long: 19,410 px. A 900 px wheel scroll jumped to y = 7395, so scroll is taken over.
- **Type:** FKGrotesk, 140 px hero, letter-spacing -8.4 px (very tight), weight 400. One family for everything.
- **Layout:** full-bleed sections, centred giant wordmark, then numbered steps. Large empty areas around the 3D object.
- **Cheap copy:** a plain ticker strip with real symbols or words at the top of the page, made from CSS only.

### 2. booleanSequence
- **Awwwards:** awwwards.com/sites/booleansequence · **Live:** booleansequence.niceunderground.xyz
- **Category / awards:** Art and Illustration, Experimental, Minimal, Single page, Typography. SOTD, Dec 18 2026, 7.35.
- **Background:** pure white `#ffffff` with pure blue `#0000ff` ink. No gradient, no texture, no shadow blur: 33 elements have hard box shadows.
- **Graphics:** one idea only: a field of `>` and `<` symbols that swaps places on a grid of canvas layers (7 canvas). Two colours in total, as the Awwwards palette shows.
- **Consistency:** the rule "two values, nothing else" runs through the logo, the controls and the 404 page ("One rule, one page"). Controls use the same `<>` glyphs.
- **Animation:** 1 CSS keyframe, 20 transitions. Motion is in the canvas: click the field and a wave runs through it. A pause button sits in the top bar.
- **Type:** Archivo 800, 196 px, letter-spacing -10.8 px for the hero; JetBrains Mono for the labels and the small controls.
- **Layout:** full-viewport art field with tiny fixed UI in the corners (brand left, `+/-`, `0/1`, pause right). Text sits inside the art, not above it.
- **Cheap copy:** one shape or glyph repeated in a grid with a 2-colour palette. Canvas is optional: a CSS grid of characters does the same on a small scale.

### 3. Quynh Folio
- **Awwwards:** awwwards.com/sites/quynh-folio · **Live:** quynh.moe
- **Category / awards:** Design Agencies, Web and Interactive, Horizontal Layout, Minimal, Portfolio. SOTD, Dec 17 2026, 7.44.
- **Background:** near-black `#070707` with warm off-white `#fef3ee` ink, behind a bold flat orange frame (top and bottom strips in the capture). Flat colour, no grain.
- **Graphics:** project thumbnails in 14 images, plus a live generative canvas (3 canvas). Text items repeat their own label (WORK WORK, ABOUT ABOUT) as a rolling effect.
- **Consistency:** one orange accent, one ink, one display face and one mono face. A fixed left tab "Site of the Day" and the clock/location block stay locked in place.
- **Animation:** 21 keyframes, 61 transitions, 4 blend-mode elements. Custom cursor (`html.has-cursor`), intro counter, invert-colour toggle, sound toggle. Motion is short and tied to hover and scroll.
- **Type:** Helvetica Now Display 700 for display, JetBrains Mono for labels (location, time, email). Huge display size against tiny mono labels.
- **Layout:** horizontal layout, big type blocks, lots of black space, fixed corner UI.
- **Cheap copy:** a small live local clock and one "invert" button. Both cost a few lines of JS and make the page feel alive.

### 4. No Mercy Michel
- **Awwwards:** awwwards.com/sites/no-mercy-michel · **Live:** no.merci-michel.com
- **Category / awards:** Games and Entertainment, Colorful, 3D, WebGL, Three.js. SOTD, Dec 16 2026, 7.45.
- **Background:** deep navy with a soft blue vignette and a faint arc line during the load screen; then a full 3D scene.
- **Graphics:** 3D WebGL world (1 canvas), strong flat colours, and a repeated "FREE STICKERS" marquee strip.
- **Consistency:** bold condensed caps, thick outline treatment, playful copy in the same voice everywhere ("YOU THOUGHT WE WERE NICE PEOPLE...").
- **Animation:** the heaviest on the list: 37 keyframes, 129 animated elements, custom 33 px SVG cursor, loading screen, scroll and click scenes. Also the slowest to reach content.
- **Type:** UnitedSansCondensed and UnitedSansRegular for display, Cetary for accents. Four font families in use.
- **Layout:** full-screen scene, centred logo, one big call to action ("ENTER THE ARENA").
- **Cheap copy:** a one-line marquee strip with a repeated phrase. CSS only.

### 5. The Content Architecture
- **Awwwards:** awwwards.com/sites/the-content-architecture · **Live:** contentarchitecture.dev
- **Category / awards:** Technology, Animation, Clean, Scrolling, Transitions, Interaction Design. SOTD, Dec 15 2026, 7.46.
- **Background:** warm paper `#f1eee7` with ink `#232323`. No gradient. A stippled dot texture is used on the floating nav pill.
- **Graphics:** a 50/50 split: text on paper left, a black panel right filled with concentric rings of the sentence "THE CONTENT ARCHITECTURE" in tiny mono type. 137 SVG, 26 canvas, 20 images. No photos in the hero.
- **Consistency:** two surfaces only (paper and ink), two fonts (Geist Sans and Geist Mono), rounded pills (283 rounded elements). Buttons are solid black with white caps; the second button is light grey: one primary, one secondary.
- **Animation:** 18 animated elements, 12 keyframes, 449 transitions. Lenis smooth scroll. The ring turns; corners rotate on hover; the nav pill floats and tucks.
- **Type:** Geist Sans 500 at 43 px for the hero. Geist Mono uppercase for labels ("FULL-STACK KIT FOR NEXT.JS AND ASTRO.", "SCROLL TO DIVE IN").
- **Layout:** asymmetric 50/50 split, tiny mono eyebrow, then headline, lead, button row. Small "SCROLL TO DIVE IN" at the bottom left.
- **Cheap copy:** a mono uppercase eyebrow label above every headline, plus a dense dot or line pattern panel built from repeated text.

### 6. Yogi Suria
- **Awwwards:** awwwards.com/sites/yogi-suria-one-thread · **Live:** ysuriadesign.co
- **Category / awards:** Design Agencies, Experimental, Portfolio, Scrolling, Sound, Storytelling, 3D. SOTD, Dec 14 2026, 7.46.
- **Background:** pure black `#000000`, off-white ink `#f2eee7`. The scene itself (3D space) is the background.
- **Graphics:** one continuous WebGL scene (1 canvas, 1 image): one red thread that links six chapters from deep space to a flying figure. No cuts.
- **Consistency:** one line of type, one thin sans, one accent (red thread), the same chapter counter (01/06) through the whole story.
- **Animation:** 5 keyframes, 84 transitions. Scroll drives a 3D camera; the cursor is hidden (`cursor: none`) and replaced; a "sound off" toggle; a gate screen before entry.
- **Type:** Geist 300, 47.5 px, letter-spacing -1.4 px. Light weight on black, small supporting text.
- **Layout:** single-screen stage with corner UI: chapter name, counter, sound, links. Content appears chapter by chapter.
- **Cheap copy:** a numbered chapter list (01 to 06) that highlights the current section as you scroll. No 3D needed.

### 7. Fine Acts
- **Awwwards:** awwwards.com/sites/fine-acts · **Live:** fineacts.co
- **Category / awards:** Art and Illustration, Culture and Education, Colorful, Graphic Design, Portfolio. SOTD, Dec 13 2026, 7.33.
- **Background:** solid bright yellow `#ffff50` with black ink. Flat, no gradient. The palette shifts across the site (yellow, blue, pink).
- **Graphics:** 28 images and 20 SVG: bold type-as-image, flat cutout shapes, plain photo cards. Little treatment on the photos (27 rounded elements only).
- **Consistency:** one loud colour per section from the same three-colour family, one typeface, the same rolling ticker ("Fun over Format, Forever").
- **Animation:** 4 animated elements, 17 keyframes, 122 transitions. Mostly CSS motion: tickers, hover swaps, a text roll. But the first 3 seconds are black on load (intro).
- **Type:** GT-Walsheim 400 at 154 px, letter-spacing -6.2 px, line-height 139 px (tighter than the size). All one family, weights do the work.
- **Layout:** huge headline fills the width, ticker strip, then a loose card grid. Very little chrome.
- **Cheap copy:** one bright flat section background with a giant headline and a rolling text strip.

### 8. Ethiack
- **Awwwards:** awwwards.com/sites/ethiack · **Live:** ethiack.com
- **Category / awards:** Business and Corporate, Technology, Typography, Storytelling, WebGL. SOTD, Dec 12 2026, 7.33.
- **Background:** dark teal `#0b191b` with white text. Flat. Depth from video (5 video) and soft filters (53 elements).
- **Graphics:** terminal-style hero, 170 SVG icons and diagrams, 15 images, 1 canvas. Security visuals read as product UI, not stock photos.
- **Consistency:** one dark teal, one white, one light grotesk. Rounded pills (652 rounded elements). The hero terminal and the section diagrams share the same line weight.
- **Animation:** 30 animated elements, 18 keyframes, 210 transitions: typed terminal lines, hover reveals, scroll fades.
- **Type:** FK Grotesk Light, 58 px, letter-spacing -2.3 px. Light weight, tight tracking.
- **Layout:** centred hero headline over a terminal; then feature blocks and diagrams. A cookie dialog covers the first view on load.
- **Cheap copy:** present one real product screen (the Python editor or the Byte for Byte result) as the hero, styled like a terminal.

### 9. Monument
- **Awwwards:** awwwards.com/sites/monument · **Live:** monument.tv
- **Category / awards:** Film and TV, Experimental, Colorful, Graphic Design, Typography. SOTD, Dec 10 2026, 7.43.
- **Background:** deep maroon `#760000` over the whole page, cream text `#eee3d1`. The hero layers flat orange pleated panels (with drawn crease lines) over a photo/video window, like a torn poster.
- **Graphics:** editorial flat graphics: a giant orange folded panel, a narrow photo slit, big display type. 77 SVG, 28 images, 3 canvas, 1 video.
- **Consistency:** maroon, orange and cream only; condensed uppercase display face everywhere; thin crease lines repeat as a graphic rule.
- **Animation:** almost all motion from GSAP, not CSS (0 CSS animations, 0 keyframes): panel wipes, image scaling, auto-playing reel.
- **Type:** obviously-narrow at weight 470, 180 px, line-height 153 px, uppercase for headlines; neue-haas-grotesk-text and larken serif for support. Three families, clearly split by role.
- **Layout:** full-bleed poster panels, centred giant headline at the bottom ("READY FOR MONUMENTAL TV?"), 16,722 px long.
- **Cheap copy:** flat colour panels with drawn crease or stripe lines layered over one photo. Pure CSS gradients, no image cost.

### 10. Continuance
- **Awwwards:** awwwards.com/sites/continuance · **Live:** continuance.ai
- **Category / awards:** Promotional, Experimental, Transitions, Storytelling, 3D, Gestures. SOTD, Dec 8 2026, 7.47.
- **Background:** light grey `#f4f4f4` with slate ink `#343849`. Flat; depth comes from fine line graphics and 13 canvas.
- **Graphics:** wireframe tech diagrams and log text ("MAPPING NEURAL SIGNATURES... LOADING <<<<< 99"), 0 images, 13 SVG. Book-cover object rendered in 3D.
- **Consistency:** one light ground, one slate ink, mono for data and labels, one display face. Corner metadata (section, log) stays fixed.
- **Animation:** 57 keyframes, 53 animated elements: boot-log sequence, section sweeps, canvas particle field. One screen tall (900 px) at load: the intro is the page.
- **Type:** objectSans 400 at 188 px for the spaced wordmark "C O N T I N U A N C E"; Roboto Mono for logs and labels. Two families only.
- **Layout:** centred wordmark on a wireframe field; tiny nav in the corners; minimal links.
- **Cheap copy:** a mono "system" line above the hero (build number, unit count) and a clean corner metadata row.

### 11. Daddy Yankee
- **Awwwards:** awwwards.com/sites/daddy-yankee · **Live:** daddyyankee.com
- **Category / awards:** Music and Sound, Animation, Parallax, Responsive, Sound, Storytelling. SOTD, Dec 1 2026, 7.42.
- **Background:** flat cobalt blue field with cream ink `#ece8dc`; one yellow accent on the "ENTER" label. No gradient, no texture.
- **Graphics:** a giant cream "DY" letterform sits behind a sharp cut-out portrait in black. 41 images, 48 SVG, 2 canvas, 1 video.
- **Consistency:** three colours (blue, cream, yellow) plus black; one condensed display face; every section uses the cut-out-on-letterform trick.
- **Animation:** 2 CSS keyframes, 67 transitions. Scroll parallax, video, entrance. A cookie box sits on the hero at first load.
- **Type:** ABC Diatype Compressed 900 at 420 px, letter-spacing -8.4 px, line-height 336 px. Inter Tight 500 and Ayer for support.
- **Layout:** one full-bleed composition, portrait centre, logo behind, small "ENTER" at the bottom.
- **Cheap copy:** put one bold word (or the logo mark) huge behind a small flat illustration or cropped screenshot in your brand colours.

### 12. Polpharma Biologics
- **Awwwards:** awwwards.com/sites/polpharma-biologics · **Live:** polpharmabiologics.com
- **Category / awards:** Business and Corporate, Technology, Animation, Parallax, Storytelling. SOTD, Nov 25 2026, 7.36.
- **Background:** white `#ffffff` with deep teal ink `#005453`. Clean and flat, with soft filters on media (28 elements).
- **Graphics:** scientific photography and diagrams, 42 images, 76 SVG, 3 canvas, 5 video. "Controlled variation" is the stated rule: one element varies per section, nothing goes off-system.
- **Consistency:** the biosimilar rule as a design system: the same layout skeleton on each section, only the media and one accent shift. 291 rounded elements keep corners soft.
- **Animation:** 28 animated elements, 3 keyframes, 156 transitions: gentle reveal, parallax on molecules, hover states.
- **Type:** Concrettem 400 at 79.5 px, letter-spacing -3.2 px; Seasonsans for body. Two families.
- **Layout:** calm corporate grid, wide margins, clear nav row across the top, one headline and one CTA pill.
- **Cheap copy:** write one rule ("one thing changes per section") and keep the same section skeleton on every block.

### 13. Agrumea Farm
- **Awwwards:** awwwards.com/sites/agrumea-farm · **Live:** agrumeafarm.it/en
- **Category / awards:** Food and Drink, Promotional, Animation, Navigation Menu, Typography, 3D. SOTD, Nov 5 2026, 7.33.
- **Background:** cream `#fdf3eb` with wine red text `#762530`; a flat orange-red strip across the very top.
- **Graphics:** a large flat illustrated label shape (wine red) with curved serif type on it, 3D jars and fruit (10 canvas), 12 images, 25 SVG.
- **Consistency:** cream, wine and orange only; an italic display serif (ivymode) for display and a humanist sans (ivystyle) for UI; pill "MENU" with one dot.
- **Animation:** 7 keyframes, 91 transitions, 4 animated elements. Lenis smooth scroll, product reveals, rolling nav letters (M M E E N N U U).
- **Type:** ivymode serif for display; ivystyle-sans 32 px for body. Classic serif/sans pairing.
- **Layout:** very open top with one giant label shape; language pills top left, menu top right, "SCROLL TO DISCOVER" centred low.
- **Cheap copy:** a curved text label on a single flat blob shape as the hero illustration. One SVG.

### 14. Brandon Yasin
- **Awwwards:** awwwards.com/sites/brandon-yasin · **Live:** brandonyasin.com
- **Category / awards:** Design Agencies, Luxury, Animation, Minimal, Photographic, Portfolio, Typography, Unusual Navigation. SOTD, Oct 24 2026, 7.31.
- **Background:** dark olive-brown `#2c2922` with warm light-grey ink `#c3beb1`. Colour palettes shift with the time of day.
- **Graphics:** editorial magazine covers side by side as navigation (34 images, 2 video), large photography with small captions.
- **Consistency:** neutral ink on the dark ground, one grotesk, a repeated "TIME TRAVEL" clock widget, the same cover framing in the menu and the work list.
- **Animation:** 6 CSS animations, 3 keyframes, 52 transitions; GSAP page and menu reveals. Menu "unfolds like magazine covers".
- **Type:** Neue Haas Unica Pro 400, 90 px, letter-spacing -3.6 px; Helvetica Now Variable for support. Two close grotesks.
- **Layout:** huge single word, small all-caps labels (BRANDON YASIN, MENU, CONTACT), magazine strips.
- **Cheap copy:** a time-of-day greeting or theme (Good morning / Good evening) and a live clock. Warm, personal, free.

### 15. OFFFForum
- **Awwwards:** awwwards.com/sites/offfforum · **Live:** offforum.com
- **Category / awards:** Events, Animation, Clean, Gallery, About Page. SOTD, Oct 16 2026, 7.33.
- **Background:** black with a full-bleed blurred photo/video of a studio (people moving). Dark overlay keeps white text readable.
- **Graphics:** a giant white "OFF FORUM" logotype across the top; a hairline bordered fact box (dates and venue); 3 images, 7 SVG only — the photo background does the work.
- **Consistency:** black, white, one serif for the long stacked line, one sans for UI. Hairline borders and pill buttons repeat.
- **Animation:** 0 CSS keyframes, 35 transitions; GSAP text reveals, background video motion.
- **Type:** Forvm serif 45 px, letter-spacing -0.9 px, uppercase, centred, stacked four lines for the main line; Baikal sans for labels and buttons.
- **Layout:** branded paper-like header row, fact box left, stacked headline centred low, pill CTA "GET YOUR FORUM TICKET".
- **Cheap copy:** the small hairline fact box (dates or key facts) in three cells with 1 px borders. Useful for "Free · No signup · In your browser".

### 16. Noho
- **Awwwards:** awwwards.com/sites/noho · **Live:** noho.ink
- **Category / awards:** Web and Interactive, Animation, Clean, 3D, UI Design, WebGL. SOTD, Sep 18 2026, 7.34.
- **Background:** warm off-white `#f1eee9` with dark grey text `#3c3c3c`, split into two panels: lighter left, slightly deeper right. Flat.
- **Graphics:** photos with a single flat coloured backdrop per card (yellow, coral, lilac, olive) inside small rounded-corner square tiles. 70 images, 67 SVG.
- **Consistency:** one product-photo rule (flat colour backdrop, one object, centred), one sans, one size for tiles, the same rounded tile corners everywhere.
- **Animation:** 1 keyframe, 1 transition in CSS, 2 canvas. Calm. The menu offers dark mode and "reduce animation" for battery saving.
- **Type:** Switzer 600, large headline on the left (multi-line, tight), 30 px in the privacy modal. One family.
- **Layout:** 50/50 split: big sentence left, right side is an asymmetric mosaic of tiles in 3 sizes. Lots of space under the text.
- **Cheap copy:** tinted photo/illustration tiles: take an image, put it on a flat brand-colour square with a rounded corner, and line them up in an uneven row.

### 17. Cerebrium
- **Awwwards:** awwwards.com/sites/cerebrium · **Live:** cerebrium.ai
- **Category / awards:** Technology, Startups, Data Visualization, 3D, UI Design, Microinteractions. SOTD, Sep 10 2026, 7.39.
- **Background:** deep navy `#101421` with an electric blue radial glow; body ink is royal blue `#172b76`. Flat plus one light source.
- **Graphics:** 3D orb and data visuals (1 canvas), 92 SVG diagrams, 50 images. One announcement ribbon on top ("CEREBRIUM IS NOW PART OF AKAMAI! READ MORE").
- **Consistency:** navy ground, royal blue, white; one light display face, Suisse Int'l for body, Suisse Mono for labels. Everything is a pill (418 rounded elements).
- **Animation:** 12 keyframes, 348 transitions, 39 filtered elements. Hero has a "CLICK AND HOLD" reveal.
- **Type:** ABC Favorit 300, 86 px, letter-spacing -2.15 px; Suisse Int'l and Suisse Int'l Mono. Mono only for tags and numbers.
- **Layout:** centred headline and CTA over a glow, ribbon at the very top, then feature blocks.
- **Cheap copy:** a one-line announcement ribbon at the top ("New: Byte for Byte, a daily puzzle") and a press-and-hold button for one special action.

### 18. Hear
- **Awwwards:** awwwards.com/sites/hear · **Live:** hear.ai
- **Category / awards:** Honorable Mention, Mar 15 2026 (AI contact center platform).
- **Background:** light warm grey `#f2efe7` page; the first dark block is ink `#1b1b1b`. Messages sit in the dark hero, product cards in soft pastel colours.
- **Graphics:** product UI cards in flat pastel green and pink; 9 videos, 66 images, 111 SVG. Cards carry big numbers.
- **Consistency:** one light ground, one dark hero, pastel accent cards, very soft shadows (143 shadowed elements) and rounded corners (304). One display and one mono.
- **Animation:** 49 keyframes, 21 animated elements, 189 transitions, 126 filters: floating cards, video loops, hover lifts.
- **Type:** homeByrd 400 at 68.6 px, letter-spacing -3.1 px, tight; Geist Mono for small labels and numbers.
- **Layout:** classic centred hero with a stat row, then a bento grid of cards. Big padding, clear headline, one demo CTA.
- **Cheap copy:** a two-card stat row with one big number each (lessons done, streak) in a soft pastel tile. Use leaf-green tints.

### 19. Dark Star Labs
- **Awwwards:** awwwards.com/sites/dark-star-labs · **Live:** darkstarlabs.io
- **Category / awards:** Honorable Mention, Apr 11 2026 (interactive animation for the space industry).
- **Background:** near-black `#131314` with a 1 px dotted grid, orange-red `#ee3a17` accent and a faint red glow behind the hero. The top strip and scrollbar are the same orange-red.
- **Graphics:** HUD line frame with cut corners, crosshair ticks and brackets; one photo/video panel bottom centre with cut corners; 51 images, 8 SVG.
- **Consistency:** locked kit: dark ground, one orange-red, dotted grid, the same line frame and bracket marks on every section; display caps + IBM Plex Mono for labels only.
- **Animation:** the most CSS motion of all: 96 keyframes, 30 animated elements, 349 transitions. Reveals, glitch or scan lines, hover brackets, marquee ticker in the CTA pill.
- **Type:** Sixsound-Regular 400, 56 px, caps, letter-spacing -0.56 px; IBM Plex Mono for labels and buttons.
- **Layout:** framed hero with headline centred, pill CTA row, media panel below. The whole page sits inside a drawn frame.
- **Cheap copy:** a thin 1 px frame with corner ticks around the hero (pure CSS borders and pseudo-elements) plus a dotted background in 8 px boxes.

### 20. Mode Chocolate
- **Awwwards:** awwwards.com/sites/mode-chocolate · **Live:** modechocolate.com
- **Category / awards:** Honorable Mention, Apr 14 2023 (low-sugar chocolate shop).
- **Background:** deep navy `#0d103c` with fine grain/noise, a soft lighter glow top-left, and a gradient promo bar (orange to yellow) at the top. Text is pale periwinkle.
- **Graphics:** glossy 3D-style product render: two chocolate bars with a milk and dark splash, floating drops, and a round lilac "70% cocoa" badge. 97 images (many as frames), 9 videos, 17 SVG.
- **Consistency:** navy and periwinkle with one warm gradient strip; rounded type; every product shot uses the same splash-and-drops style and the same round badge.
- **Animation:** 58 animated elements, 18 keyframes, 149 transitions: floating drops, splash loop, badge pulse.
- **Type:** Termina Bold 700 at 52 px for the headline, Termina Medium for labels, Roc Regular for body. Rounded, soft display face.
- **Layout:** centred two-line headline, two product renders side by side, one round claim badge, slim top nav with logo centred.
- **Cheap copy:** CSS noise/grain overlay (one tiny tiled PNG or SVG) plus a radial brand-colour glow on the dark ground.

### 21. Soma Reality
- **Awwwards:** awwwards.com/sites/soma-reality · **Live:** somareality.com
- **Category / awards:** Honorable Mention, Nov 18 2024 (neurotechnology).
- **Background:** black with one large radial iris/fan graphic (teal, gold and blue rays around a dark pupil) on the right. The left holds the text.
- **Graphics:** serif headline, 30 images and 21 SVG, scientific renders; pill outline buttons top right; small partner logos along the bottom.
- **Consistency:** black, one serif display, one clean sans for body, mono for labels, pill buttons, the same iris ray motif.
- **Animation:** 116 CSS keyframes, 87 transitions: slow iris rotation, reveal on scroll. Note: a large consent dialog covers the hero on load.
- **Type:** ivymode 400 at 43.6 px for the headline; Manrope for body; IBM Plex Mono for labels. Serif + sans + mono, three roles.
- **Layout:** split hero: text left, graphic right; partner strip low; lots of black space.
- **Cheap copy:** an SVG radial ray or halftone burst behind a section heading in the brand accent, at low opacity.

### 22. Cine Casero
- **Awwwards:** awwwards.com/sites/cinecasero · **Live:** cinecasero.uy
- **Category / awards:** Film and TV, Institutions, Photography, Retro, Scrolling. SOTD, Nov 11 2022, 7.46.
- **Background:** warm light grey `#eae9e4` with ink `#1c1c1c`; flat red-orange strip on top.
- **Graphics:** archive family photos and film stills (37 images, 2 video) with a documentary feel; 15 SVG.
- **Consistency:** paper grey and ink, one warm red strip, IBM Plex Sans for UI, Ivy Mode serif for headings; the same photo-framing on every block.
- **Animation:** 4 keyframes, 48 transitions: GSAP scroll reveals, gentle image parallax, audio on/off button in the header. Calm and light.
- **Type:** "Ivy Mode" serif for headings, IBM Plex Sans 700 for labels and menus. Serif display + sans UI.
- **Layout:** centred single-column archive layout with a centred logo, letterboxed media, generous grey space.
- **Cheap copy:** a warm off-white "paper" section with a serif heading and a thin coloured top strip. Cheap, calm, and easy to keep consistent.

### Category picks (nominees, visited live)
- **Silencio Super Market** (silencio.es/supermarket) — 3D and typography. Vertical white-to-grey gradient (`#fff` to `#ddd`), Neue Haas Display 200 at 228 px with -11.4 px tracking, a chrome 3D shopping cart over the letters, one blue accent (the cart handle), a line-art starburst sticker, and four colour dots. Cheap copy: put one 3D-ish or cut-out object over your giant headline and let the type sit behind it.
- **Mimom Portfolio** (mimom.net) — illustration. White ground, big white rounded cards with soft coloured glows, circular crops of illustrated objects, a black active pill ("Works"), and a rotated vertical caption. 204 images. Cheap copy: circular crops with a soft coloured shadow under each.
- **Jammie** (jammie.ai) — animation and e-commerce. Flat red `#d7192f` and cream `#fff4e2`, Sofia Sans Extra Condensed 900 at 60 px for display, Hanken Grotesk for body, JetBrains Mono for tags; large cream rounded cards (215 rounded elements). Cheap copy: one loud background colour with cream cards.
- **amitch.design** (amitchdesign.com) — minimal and typography. Dark `#1e1d1c`, tiny Inter body text, huge empty space, live "MY TIME / YOUR TIME" clock, one canvas. Cheap copy: a two-clock or "your progress / today" micro widget.
- **Birthday Website Maker** (birthdaywebsite.app) — typography and SaaS. White, Plus Jakarta Sans 800 at 52 px, DM Sans body, pill buttons, 412 rounded elements and 228 soft shadows. Cheap copy: friendly rounded display face with very round buttons.

### Screenshots (what to notice)

| Screenshot | Site | What to notice |
|---|---|---|
| ![Content Architecture](qa/awwwards/contentarchitecture.png) | The Content Architecture (SOTD) | 50/50 paper/ink split. Big Geist headline left, mono eyebrow, two black/light buttons, and the right half is a typographic ring with no photo. |
| ![booleanSequence](qa/awwwards/booleansequence.png) | booleanSequence (SOTD) | Two colours only (blue on white). The art is a grid of `>` and `<`; the tiny UI sits in the corners inside the art. |
| ![Mode Chocolate](qa/awwwards/modechocolate.png) | Mode Chocolate (HM) | Navy ground with grain and a soft glow, pale periwinkle type, rounded type, and product splashes with one round badge. |
| ![Dark Star Labs](qa/awwwards/darkstarlabs.png) | Dark Star Labs (HM) | 1 px dashed grid, thin orange line frame with cut corners and crosshairs, one accent colour, caps display + mono labels. |
| ![Noho](qa/awwwards/noho.png) | Noho (SOTD) | Warm off-white split. Left: one big tightened sentence. Right: square photo tiles, each on one flat colour, in an uneven mosaic. |
| ![Fine Acts](qa/awwwards/fineacts-scroll.png) | Fine Acts (SOTD) | Giant word as the layout, flat yellow palette, plain photo cards and a small ticker. Type does the heavy lifting. |
| ![Daddy Yankee](qa/awwwards/daddyyankee.png) | Daddy Yankee (SOTD) | One flat blue field, a giant cream letterform behind a sharp cut-out portrait, one tiny yellow "ENTER". |
| ![OFFFForum](qa/awwwards/offforum.png) | OFFFForum (SOTD) | Blurred photo background with dark overlay, giant white logotype, hairline fact box, stacked serif caps and a white pill CTA. |
| ![Silencio](qa/awwwards/silencio.png) | Silencio Super Market (nominee) | Thin, wide, 228 px display type; one chrome 3D object crosses the letters; blue appears only on the cart handle; colour dots as a control. |
| ![Mimom](qa/awwwards/mimom.png) | Mimom Portfolio (nominee) | White ground with soft coloured glows, big rounded cards, circular crops of illustrated objects, one black pill for the active tab. |

Full-size captures of other visited sites (ethiack, hear, cerebrium, brandonyasin, continuance, cinecasero, darkstarlabs, jammie, amitchdesign, birthdaywebsite, somareality, agrumea, quynh, nomercimichel) were also taken during the visit.

---

## Part 2: Rules for our sites

### A. Patterns worth copying (12)

| # | Pattern | Proof sites | On Bytelette | On Bin Bonnet |
|---|---------|-------------|--------------|---------------|
| 1 | **One ground, one accent, one type voice.** Lock the palette and fonts. No fourth colour, no new font for a section. | booleanSequence, Dark Star Labs, Quynh Folio, Polpharma | Dark ground `--bg #130f0c` + panel `#1c1611`. Amber = next action, leaf `#55bd8c` = done. Only Gabarito + JetBrains Mono. | White `#ffffff` / light grey `#f1f3f6` ground, navy outlines, one blue accent per view. No second accent. |
| 2 | **Headline is the hero image.** Giant, tight, friendly type instead of a stock hero photo. | Fine Acts, Silencio, Daddy Yankee, Ethiack | "Learn to code, one little byte at a time." set big in Gabarito 800/900, tight tracking; the bitten-cookie logo overlaps a letter, like Silencio's cart. | "KEEP IT COVERED" in heavy caps with tight tracking, navy outline, one small flat illustration of the covered item overlapping the type. |
| 3 | **Mono labels above a big headline.** Small uppercase mono eyebrow, then big sans headline. | Content Architecture, Continuance, Cerebrium, Soma Reality | JetBrains Mono eyebrow such as "PYTHON · IN YOUR BROWSER · FREE" above the headline. Keep size 12–14 px and real letter-spacing. | Monospace or neutral caps eyebrow "BIN BONNET" or "NEW COLOUR" above "KEEP IT COVERED". |
| 4 | **Rounded colour-block tiles for images.** Each photo or illustration sits on one flat colour with a rounded corner, in a loose mosaic. | Noho, Mimom, Fine Acts | Lesson and unit cards as rounded tiles on `--panel`, each with one icon or illustration on a flat tint (amber-tint, leaf-tint, paper). Same tile size and radius on every screen. | Product tiles on light grey squares with navy outline and one blue tint each, rounded corners, uneven 2-row grid. |
| 5 | **Grain, glow or dot texture on a flat ground.** Cheap depth with no photos. | Mode Chocolate, Dark Star Labs, Cerebrium | One very low-opacity amber radial glow at the top and leaf glow at the bottom of the landing page (already in the tokens). Add a subtle noise overlay only if it stays under 5 KB and under 4% opacity. | Light grey blueprint dot grid or faint paper grain behind the hero; one soft blue radial glow behind "KEEP IT COVERED". |
| 6 | **A hairline frame with corner ticks.** Thin 1 px lines and small corner marks hold the hero together. | Dark Star Labs, OFFFForum, Quynh Folio | Optional on the landing hero only: a 1 px `--hair-2` rounded frame with amber corner ticks around the demo/editor panel. | A navy 1.5–2 px outline frame with corner ticks or stitch dashes around the hero, matching the navy outline language. |
| 7 | **Hairline fact strip / ticker.** One line of small repeated facts or words on a strip. | OFFFForum, Fine Acts, Autopilot, No Mercy Michel | Strip under the hero: "FREE · NO SIGNUP TO START · RUNS IN YOUR BROWSER · ONE BITE AT A TIME". Static on reduced motion; pause on hover. | Strip: "KEEP IT COVERED · NEW COLOURS · BIN BONNET" in navy on light grey or blue. CSS-only marquee. |
| 8 | **Two buttons, two jobs.** One solid primary, one soft secondary, same radius, big tap area. | Content Architecture, Hear, Cerebrium, Agrumea | Amber primary "Start learning" with the one-lip shadow, leaf or soft secondary "See the path". Min-height 58 px as now. Never two amber buttons in one view. | Blue solid primary "Shop Bin Bonnet", white secondary with navy outline. Same size and radius on both, large tap area. |
| 9 | **One small living detail.** A live clock, greeting, build number or counter that proves the site is real. | Quynh Folio, Brandon Yasin, amitch.design, Content Architecture | Keep the footer build number and streak; add a time-of-day greeting on Path ("Good evening, learner") in Gabarito. | A small "Updated today" or live stock counter ("3 left in blue") in navy mono caps. |
| 10 | **Numbered sections that track scroll.** 01–06 chapter numbers with the current one highlighted. | Yogi Suria, Autopilot, Cerebrium | Unit path steps numbered 01, 02, 03… with the current unit highlighted in leaf. No 3D needed. | Three numbered steps: 01 Choose, 02 Cover, 03 Keep it covered. Highlight the step in view. |
| 11 | **Pressed / hold interaction for one special action.** Most buttons press; one button asks to press and hold. | Cerebrium ("CLICK AND HOLD"), Bytelette one-lip buttons already | Keep the button lip. Use one subtle pick-up on hover (4 px to 5 px lip, 120 ms) and a leaf "done" tick that pops in 200 ms on a correct answer. | Pressed state: button moves down 2 px, outline stays navy, shadow shortens. 120–160 ms. No long hold on shop actions. |
| 12 | **Calm-motion switch and honest copy.** Offer "reduce animation" and sound off; write plain, friendly microcopy. | Noho (dark + reduce animation), Yogi Suria (sound off), BooleanSequence 404, Ethiack terminal tone | Respect `prefers-reduced-motion` everywhere; keep sound off by default with a visible switch. Friendly errors ("Not quite. One more byte?"). | Respect `prefers-reduced-motion`; short hover lifts only. Plain, warm copy on buttons and empty states. |

### B. Effects to avoid (why not)

| # | Effect | Seen on | Why not on our sites |
|---|--------|---------|----------------------|
| 1 | **Full-screen WebGL/Three.js hero or 3D story** | Yogi Suria, Noho, No Mercy Michel, Agrumea | Adds 500 KB to 1 MB+ of JS and a GPU-heavy loop. Pushes LCP out, heats phones, drains battery. Bytelette must work offline through `sw.js` and Pyodide is already a heavy first-run download. Use CSS/SVG instead. |
| 2 | **Preloader, gate screen or 3-second black intro** | Continuance boot log, No Mercy loading screen, Fine Acts black open, Yogi Suria gate | The user sees nothing on first paint. It hurts perceived speed, back-button return, and screen readers. Our landing page should show the headline and "Start learning" at once. |
| 3 | **Hijacked scroll / smooth-scroll lock (Lenis, snap)** | Autopilot (900 px wheel moved 7395 px), Continuance, Agrumea, Content Architecture | Breaks keyboard paging, trackpad precision, Ctrl+F and anchor links. On a lesson site, learners scroll while reading code. Keep native scroll; use `scroll-behavior: smooth` only for in-page jumps. |
| 4 | **Custom cursor that hides the real pointer** | Yogi Suria (`cursor: none`), Quynh, No Mercy Michel | People lose the pointer, hover targets feel off, and low-vision or motor-impaired users are hurt. Keep the native cursor; a hover lift is enough feedback. |
| 5 | **Consent or cookie walls over the hero** | Ethiack, Daddy Yankee, OFFFForum, Soma Reality | Covers the first view and adds friction before any value. Bytelette sets no cookies and has no popup by rule (release gate checks this). Bin Bonnet must not add marketing scripts that need a banner. |
| 6 | **Autoplaying video loops and sound** | Monument reel, Mode Chocolate (9 videos), Hear (9 videos), Daddy Yankee | Video loops are megabytes per second and compete with the Pyodide download. Autoplaying sound surprises people and must stay off. Use a poster image and a click-to-play video only. |
| 7 | **Oversized display type (180–420 px) without limits** | Daddy Yankee (420 px), Silencio (228 px), booleanSequence (197 px), Fine Acts (155 px) | Looks great on a 1440 px desktop, takes the whole phone screen, pushes the CTA below the fold and can overflow. Use `clamp()` and cap the hero so the headline and the main button fit in 100svh on a 390 px phone. |
| 8 | **Invert-colour flash and fast colour swaps** | Quynh "INVERT", No Mercy scene flashes | Bright full-page inversions can trigger photosensitivity and break contrast checks. Bytelette contrast is held to WCAG AA in every state. Change one element per hover or focus, never the whole page. |
| 9 | **Split-text letter-by-letter reveals on body copy** | Several winner heroes (Quynh, OFFFForum, Monument) | Splits words for screen readers, breaks copy-paste, adds JS, and delays reading. Use it at most on the one hero headline, keep the real text in the DOM, and never on lesson text or buttons. |
| 10 | **Four or more font families** | No Mercy Michel (UnitedSans, UnitedSansRegular, Cetary) | Each family is a download and a visual rule to police. Bytelette self-hosts Gabarito and JetBrains Mono with strict gates. Stay at two families on both brands. |

### C. Quick checklist before we copy anything
- Does it fit the brand? Bytelette: dark warm ground, amber + leaf, Gabarito + Mono, rounded, big lip buttons. Bin Bonnet: white and light grey, navy outlines, blue accent, "KEEP IT COVERED".
- Does it cost under 50 KB and zero new requests? If not, skip it.
- Does it work with keyboard only and with `prefers-reduced-motion`? If not, rework it.
- Does the first screen show the headline and the main action on a 390 x 844 phone?
- Does contrast stay at WCAG AA in hover, focus and disabled states?
