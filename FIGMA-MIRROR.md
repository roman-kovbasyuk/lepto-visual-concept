# Changes made in code that Figma does not have yet

The web deck is the working document. Copy these changes to the Figma file "HGS" (page ",") in one pass when the deck is done.

## Slides drawn in code (custom.js / deck.config.json)

- Key visuals (satellite, 6G in 3D, antenna): live scenes from `scenes/`, only the logo (x 120, 170 px wide) and the visual. No text.
- Traffic reference ("5G is full"): heading "5G is full. / 6G needs a new lane." in the slide heading style under the logo, a note under it on the left,
  the scene moved 150 px down, "GHz" and "THz" as 1 px outlines at 50 % at the bottom.
- Visual language order: satellite (opener) → From one glyph → The glyph set → 6G → antenna → traffic → generator.
- Visuals generator (293:312): the app fills the slide (no header, footer or logo), note strip "Basic version …" at the bottom.
- Website footer (230:61255): footer rebuilt in HTML; the call-to-action band shows the live ground antenna scene instead of the 6G video.
- Exhibition stand: picture from frame "23" (230:61156) with two captions: "Roll-up banner" and "Wall screen". Replaces 248:981.
- Dark and light (248:477): no hex codes; the circles are now squares (110.7 px, radius 4, 12 px gap, thin inner border), six per panel along the bottom.
- Space gradient (262:19219): renamed "Space horizon gradient"; the ellipse is stretched horizontally (rx 2271.5 → 3300, same centre and stops);
  the dots are 140 px apart (centres y 400, 540, 680); they open 1-2-3 from the first circle while the gradient fills.
- From one glyph (248:838): Switchboard scene under the text, scrim to y 620.

## Deck structure

- Sections: Intro · Logo · Color · Typography · Visual language · Brand in use · Thank you.
- Logo section order: 312:2 Built on λ, 230:449, 263:19473, 262:19362, 263:19391 Drawn, not typed.
- Presenter comments (notes.js) are in design-team voice (no "we", "our", "us").

## Type
- All main headings: Kumbh Sans **Medium** 76 px (not Bold), including "THz for space"; "Thank you" in Medium.
- Type scale (230:484): Display, Title and Heading samples in Medium, labels "Kumbh Sans Medium"; caption sample "From design through production".
- Typefaces (230:458): caption "Headlines in Medium, display and big numbers". Type in the interface (248:688): "Kumbh Sans Medium 56 · 106% · −3%".

## More slides changed in code
- 248:838: heading "Visuals based on bytes and bits"; points 01 Data, 02 Transmission and motion, 03 Made from the name; points at y 340, scrim 530.
- Traffic reference: no heading; lead text in Kumbh Sans Medium 44 under the logo: "One symbol, many applications. The same glyph language tells any story…".

## Pitch deck section (new)
- Opener drawn in code: "05 Pitch deck", heading "The brand in the pitch deck", lead text, strip of five thumbnails with captions.
- Five slides from Section 57 (307:13326), shown full screen in order: THz for space, The problem, The product, Roadmap, Competition
  (images cropped from the frames "slides 05 … 01", which show the slide at 81 % on white).
- Removed from the deck: "Type in the interface" (248:688) and the old "THz for space" (230:538) in Brand in use.

## Latest scenes and references (2026-11-17)
- `scenes/` holds all 12 scenes from the latest renderer ("lepto-scenes 2"), plus two variants on black made for screening over a gradient:
  `ground-antenna-dark.html` (website footer) and `satellite-dark.html` (pitch "THz for space").
- New references after the cars slide: Signal icons, Lambda field, Poster, C5, Aperture (logo + live scene, no text).
- Website footer: the CTA band has the horizon gradient across the full width; the antenna base sits on the band's bottom edge.
- Pitch deck: slides shown on their white Figma frames with margins. "THz for space" and "The problem" are rebuilt with live scenes
  (satellite, signal icons) under the Figma text layer.
- Presenter comments: solid Lepto-blue fill (#86D2FB), black text, chat-bubble tail at the bottom right.
- Slide 19 (Reference: poster) uses the newer poster scene from Downloads (13:09).
- Pitch "The problem": the newer, smaller icons scene (`signal-icons-pitch.html`); the labels are text in code, each centred on its icon
  (centres x 317, 776, 1244 in the slide box); second-line opacity unified at 60 %.
- Pitch slides 1–5: the logo with cut e and o (top right) is replaced by the logo without cutouts (white; Lepto blue on the product slide).
  In Figma, swap the logo instance in "slides 01–05" to the closed logo (217:858).
- New slide after the stand: T-shirt (Group 69, 307:13333) with captions "Back" and "Front".
- Stand (slide 24): Group 70 (people as hatched silhouettes).
- Reference: signal icons (slide 17): scene "signal-icons (3)" on black, screened over the horizon gradient across the full width.
- Thank you: no presenter comment.
- Slide 18 (Reference: lambda field) uses the newer lambda scene from Downloads.
- Slide 15 (Reference: antenna) uses the newer ground antenna scene from Downloads.
- Pitch "Competition": the column header "Lepto" is now the Lepto logo (no cutouts, Lepto blue #86D2FB, 72 px wide, centred on the column).

## New logo and legal name (2026-11-19)
- The client asked for a taller ascender and deeper descenders. The t now reaches the top of λ; the descenders of λ and p are deeper
  (in a logo 2000 units wide: t top 61 → 1, descender 751 → 810; the letter widths, the x-height and the stroke did not change).
  Source: the client's PNG, traced to `media/logo/lepto.svg` (also `lepto-f2.svg`, `lepto-blue.svg`; the old one is `lepto-previous.svg`).
  In Figma, redraw the logo components "Lepto logo / White" (225:6) and "Logo 2" (228:17676, 217:858); the instances then update.
- Every logo in the deck is the new logo: slide logos, header logos, the code logo (key visuals, website footer, pitch slides,
  the competition column) and the five pitch thumbnails.
- "Drawn, not typed" (263:19391): guides drawn in code at the new metrics. λ top and ascender are one line (y 390),
  x-height 494, baseline 740, descender 836. The ovals and the stems moved with them; "stroke 19" sits above the t.
- New slide after it: "Previous and new" with a switch: Previous · New · Overlay (keys 1, 2, 3). The previous logo sits on the same baseline.
- Legal name: "Lepto AG" everywhere (was "Lepto GmbH") in 230:458, 230:484, 230:538, 248:1241 and the website footer copyright.
- Still with the old logo: the stand (Group 70) and T-shirt (Group 69) pictures. Export them again after the components are updated.

## Pitch deck slides as live text (2026-11-19)
- The five pitch slides (THz for space, The problem, The product, Roadmap, Competition) are live HTML now, not pictures.
  They copy the Figma frames "slides 05 … 01" and use the new logo; the Competition column header is the logo in Lepto blue.
  The product photo is `media/pitch/03-photo.webp` (cut from the frame, logo and caption removed).
- The thumbnails on the pitch deck opener are live small copies of the same slides (scene stills `01-scene.webp`, `02-scene.webp`).
- Typefaces slide (230:458): a Kumbh / Helvetica switch (code only, an experiment; nothing to copy to Figma unless the type changes).
- T-shirt (slide 26): new picture without a logo; the logo with the claim is drawn live on the front (Lepto light blue #31B1E7).
- Stand (slide 25): two pictures without logos, one per typeface (`stand-kumbh.webp`, `stand-helvetica.webp`); the font switch picks one.
  The logo with the claim is drawn live on the roll-up and on the wall screen. In Figma, put the new logo instance on Group 70 and Group 69.
- Pitch "The problem" (slide 29): scene "signal-icons (6)" (wave, scale arrows, question grid, smaller); labels centred on the icons (x 428, 1020, 1597 in the 1920 slide).

## Logo option 3 (2026-11-20, code only)
- "Drawn, not typed": a quiet footer link "· Option 3" swaps every logo in the deck for the third option from Figma (374:5977, Group 79):
  the "lepto" wordmark with a round λ mark. Colours as in Figma: navy + light blue on white, ice on Lepto blue, light blue on dark.
  A second click restores the λ logo; a reload always starts with the λ logo. Nothing to copy to Figma.

## Option 3: logo from Figma 374:6003 (2026-11-20)

- The deck uses the Figma component Group 80 (374:6003): the new mark (Group 42, a 118.5 circle with the λ and a pixel pattern) and the wordmark (Group 79).
- The drawing is 533 × 176.5 (the mark starts at x 0). Source: `media/logo/lepto-option3.svg`.
- Figma is the source for this logo, so nothing needs to be mirrored.

## Brand font Arial, logo colours, Option 3 removed (2026-11-23)

Copy these changes to Figma:

- Brand font: Arial only. Kumbh Sans, Inter and JetBrains Mono are removed from the slides.
  - Set all slide text in Arial. Kumbh Medium and Inter Regular or Medium become Arial Regular.
  - Typefaces (230:458): the left column shows Arial with the weights Regular and Bold. The caption is "Brand font: headlines, text and data". Remove the second column (Inter).
  - Type scale (230:484): the style names are "Arial Regular".
  - Stand (slide 25): the deck uses `stand-helvetica.webp`, the picture with the type in Helvetica.
- Logo colours:
  - On dark grounds: light blue #31B1E7 (it was white).
  - On white: Lepto blue #0F7CB7.
  - On Lepto blue: white.
  - The previous logo on "Previous and new" is light blue too.
  - The pitch slides use #31B1E7, also in the Competition column header (it was #86D2FB).
- Option 3 is removed from the deck: no footer link and no second guide set on "Drawn, not typed". The sections above about Option 3 are history only.

## Line height by type size (2026-11-23)

The bigger the type, the tighter the lines. Copy these values to the Figma text styles:

| Size | Line height |
| --- | --- |
| 96 px and up (display) | 100 % |
| 64–95 px (main headings, 76 px) | 105 % (76 px → 79.8 px) |
| 48–63 px | 110 % |
| 36–47 px | 115 % |
| 28–35 px | 120 % |
| Under 28 px (body) | no change |

- The deck uses a value only when it is tighter than the Figma value. The first line of each text stays in its Figma position.
- The deck engine (`index.html`) had a bug: a text block used a 16 px base size, and this added about 20 px between heading lines. The block now takes the size of its text. Figma did not have this bug.

## New slides: Brand colors and Logo colors (2026-11-23)

- Two new slides come before "Dark and light". They are built in code (`palette` and `logocolors` in `custom.js`). Add them to Figma as new frames.
- Brand colors (slide 8):
  - The palette is drawn as a half sphere that rises from the bottom edge (center 960, 1080; radius 720). White is the core.
  - The rings from the outside in: Deep space #020833, Lepto blue #0F7BB5, Light blue #31B1E7, Pale blue #86D2FB, Ice #E6F6FF and White #FFFFFF.
  - The area of each ring follows its share of a page: 20, 12, 8, 5, 3 and 2 %. Black #000000 is the ground (50 %).
  - The only labels are the share and the hex code at the bottom of each ring.
- Logo colors (slide 9):
  - The left half is white, with the logo in Lepto blue #0F7BB5. The right half is black, with the logo in light blue #31B1E7.
  - The only labels are the name and the hex code.
- One value for Lepto blue: #0F7BB5, the value of the Figma swatch. The logo file `lepto-blue.svg` has #0F7CB7. In Figma, set the logo color to #0F7BB5.

## Color names: one name, one value (2026-11-23, replaces the names above)

| Name | Value | Use |
| --- | --- | --- |
| Lepto blue | #31B1E7 | The main color and the logo color, on dark and on white grounds |
| Dark blue | #0F7BB5 | Links and accents in the light scheme. The logo is white on it. |
| Pale blue | #86D2FB | Labels on dark, the light of the gradient |
| Ice | #E6F6FF | Light grounds |
| Deep space | #020833 | Panels on dark, text on light |
| Black | #000000 | The ground of the dark scheme |
| White | #FFFFFF | Text on dark, the ground of the light scheme |

- The name "Light blue" is not used. Before, it meant #31B1E7.
- Before, "Lepto blue" meant #0F7BB5. Now it means #31B1E7 only.
- Brand colors (slide 8): the rings from the outside in are Deep space 20 %, Dark blue 8 %, Lepto blue 12 %, Pale blue 5 %, Ice 3 % and White 2 %. A readout on the Lepto blue band, on the center line, shows "Main color", "Lepto blue" and "#31B1E7 · 12 %". If you point at a ring, that ring grows (scale 1.06), the other rings shrink (scale 0.94) and darken, the readout moves onto its band, and the bottom labels hide. A click copies the hex code. In Figma, show the default state only.
- Logo colors (slide 9): the logo is Lepto blue #31B1E7 on the white half and on the black half.
- Logo on white (slide 5, the light scheme card on slide 10, The product pitch slide): Lepto blue #31B1E7. Before, it was #0F7BB5.
- Dark and light (slide 10), new copy:
  - Dark scheme: "Lepto blue marks data, links and highlights."
  - Light scheme: "Lepto blue takes the logo, dark blue the links and accents."

## Roll-up and stand as two slides, claim in Arial Regular (2026-11-23)

- The slide "Exhibition stand" (roll-up and wall screen together) is replaced by two full-bleed pictures, without captions:
  - Slide 27, Roll-up banner: `media/use/rollup.webp` (the flat print and the roll-up mockup).
  - Slide 28, Exhibition stand: `media/use/stand-wall.webp` (the wall screen, cut to 16:9 at the bottom).
- The pictures `stand-kumbh.webp` and `stand-helvetica.webp` are no longer used.
- Claim "Powering 6G communication in space and on Earth": Arial Regular, sentence case, letter spacing 0.
  - Before, it was caps, Semibold, with 10 % tracking.
  - This applies to "Logo with the claim" (slide 6) and to the lockup on the T-shirt.
- Slide 6, the claim: two lines, "Powering 6G communication" and "in space and on Earth". The block is centred vertically on the divider and the logo (centre y 540, top 496.3).

## Key visual slides, Typefaces, overview pictures (2026-11-23)

- Key visual slides (14 and 17 to 24): the small logo at the top left is replaced by the heading "Key visuals".
  - Style: the H1 style (Arial 76 px, line height 79.8 px, letter spacing −2.66 px) in Lepto blue #31B1E7, at x 120, y 204.
  - "5G is full": the note moves down to y 316, and the scene moves down to 190 px.
  - C5 and aperture: a soft black corner (a radial gradient from the top left) behind the heading, because the glyph field fills the frame.
- Typefaces (slide 12): the character set is twice the Figma size (52 px). The caption moves to y 926.
- The overview grid now uses pictures in `media/thumbs/`, made with the scenes running (`tools/thumbs.cjs`). These pictures do not change automatically: after a slide changes, run the tool again.

## Pitch slides updated from the PowerPoint "Lepto Deck.pptx" (2026-11-30)

The PowerPoint of 26 Nov 2026 is the latest version of the pitch. Copy these changes to the "Lepto Pitch / NN" frames on Figma page 9 (452:524):

- 02 Choose your lane: "GHz" outline at (149, 812), 204 × 79; "THz" outline at (1028, 821), 173 × 70.
- 04 THz for Space: the three list rows move up 177.6 px (rows at y 458, 590, 722).
- 06 Lepto's Solution: "Design through production in our hands!" in one line at (1068.6, 977.6).
- 09 Data center: the four devices face the viewer (render from the PowerPoint, turned upside down so the stem is at the top),
  boxes (502.6, 515.1), (737.3, 515.1), (980.4, 515.1) at 226.9 × 233.6 and (1197.3, 438.5) at 202.3 × 208.2.
- 12 Market expectation: ">25" at 173 px (no space); "Lepto devices are in use at / world-leading THz research groups" white 28 px at (384.6, 269.1);
  partner list and quote at 28 px; the chart is 1.112 times taller (grid y 318 to 918.7), legend from y 498.5, years at y 944.6, "YEAR" at y 986.5.
- 17 The ask: Empa logo 251.9 × 47.4 at (80, 924.8); ESA BIC logo 314.8 × 43.1 at (482.8, 929).
- The download copy media/files/Lepto-Deck.pptx has the slide 2 screen recording at 1938 × 1080 (the original is 3966 × 2210), so that the file is smaller than 25 MiB for Cloudflare.

## Slide 31 "The brand in the pitch deck": the download button (2026-11-30)

- The "Download the pitch deck · PPT" button is now Lepto blue (#31B1E7) with deep-space text (#020833).
- The button is centred on the slide (x = 960) below the thumbnails, at y = 830.

## Opening slide and business cards (2026-11-30)

- Opening slide: it is now drawn in code (`DECK_CUSTOM.opening`), not the Figma frame 308:13.
  - The background is the live "Star field" scene from the generator (`scenes/starfield-dark.html`) on the horizon gradient.
  - The header has the logo at the left, with a line at y = 160.
  - The title is aligned left at x = 120, 104 px.
  - The stars fade to transparent from y = 440 to y = 780, so the horizon glow below has no stars.
  - The footer has "Swiss Professionals for Lepto AG", "30 November 2026" and "Version 1.0", with a line at y = 944.
- Business cards slide:
  - The slide ground is light grey (#ECEEF1). The form and the switches use dark type.
  - The dark card front is #05070D, not #020833.
  - The "Download for print" button is Lepto blue, 48 px lower, and its first line is bold.
  - The name and the website on the card front are Lepto blue (#31B1E7), on the white and on the dark front, and in the print PDF.
  - The "Download for print" button is 50 % larger: 30 px and 21 px type, 21 × 48 px padding.

## Slide order (2026-11-30)

- "Drawn, not typed" (263:19391) is removed from the deck.
- "Logo on white, blue and navy" (263:19473) is removed. "Logo colors" (white and black halves with downloads) moved from the Color section to its place, slide 5 in the Logo section.
- The deck now has 46 slides.

## Contents slide and thank-you slide (2026-11-30)

- New slide 2 "Contents", drawn in code (`DECK_CUSTOM.toc`):
  - The header is "00 Contents" with the logo at the right. The heading is "In this presentation".
  - The left column lists the six parts with their first slide number: 01 Logo, 02 Color, 03 Typography, 04 Visual language and generator, 05 Brand in use, 06 Pitch deck. A click opens that slide.
  - The right column has the label "From the design team" and two short paragraphs about the new logo and the parts of the presentation.
- The pitch deck section opener now has the number 06 (it was 05), the same as in the contents.
- The last slide "Thank you" is drawn in code (`DECK_CUSTOM.thanks`), not the Figma frame 248:1241.
  - It has the same star field, horizon glow, header and footer as the opening slide.
  - "Thank you" is 180 px, aligned left. Below it is "Questions, thoughts and next steps."
  - The footer has "Lepto AG · Visual identity" at the left and "lepto.ch" at the right.
- The deck now has 47 slides.
- Business cards: the back has an editable slogan, "Powering 6G communication / in space and on Earth" (a two-line Slogan field in the form).
  - White back and gradient back: centred at the bottom, 56 px from the edge, 22 px / 28 px. Black 60 % on white, white 78 % on dark.
  - Lambda field back: at the top left, because the logo is at the bottom left.
  - The print PDF draws the slogan in the same place.
