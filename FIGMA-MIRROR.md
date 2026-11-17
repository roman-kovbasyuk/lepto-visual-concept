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
