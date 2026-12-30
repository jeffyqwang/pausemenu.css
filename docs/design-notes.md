# Design notes

[简体中文](design-notes.zh-CN.md)

How the five themes were made, and why they work. The short version: **a style is five tokens, two or three shapes and one rhythm.** You do not need to copy a screen to get its mood.

## The recipe

1. **Look at real screens.** Menus, result screens, maps, title screens. Do not draw from memory.
2. **Fix five tokens.** Page, panel, main colour, one small contrasting detail, type. One main colour only.
3. **Find the shapes people would recognise.** A slanted block, a crooked sticker, a corner bracket. Keep two or three.
4. **Decide the rhythm.** Aligned or deliberately not? Airy or dense? Symmetric or leaning?
5. **Borrow the language, not the assets.** No logos, characters, screenshots, icons or fonts from the game.

## Why slanted blocks feel fast

*midnight.* Horizontal and vertical lines are at rest. A tilt of 5° to 14° reads as movement. The tilt only works if it repeats at the same angle, so every block here uses `skewX(-14deg)` and the wide band behind the hero uses `skewY(-5deg)`. Hard edges help: no rounded corners, no soft shadows.

## One hue is enough for a whole page

*midnight.* Page, panels, lines and accent are all blue and differ only in lightness, so the page can hold many elements without looking busy. The yellow moon is the only warm spot, which is why the eye goes there first. *gilded* does the same with a single gold.

## Let the number be bigger than the title

*midnight, heist, channel.* The date is larger than the headline. That is the wrong order by the textbook, and it is exactly what gives the page a focal point. *hud* and *gilded* go the other way and shrink the same date to one spaced-out line, because they get their mood from restraint.

## Tilt the box, never the paragraph

*heist.* Every sticker has a different angle, between 1° and 6°, yet the grid under it is regular. The boxes are messy, the layout is not. Labels and headlines may tilt. Anything longer than a line stays level.

## More things worth stealing

- **Hard offset shadows** (*heist*) are the language of printing, not of interfaces. `box-shadow: 10px 10px 0 red` with no blur. Give the box a light border, or it melts into a dark page.
- **Halftone dots** (*heist*) stop a large flat colour from looking empty: one `radial-gradient` tiled at 14 px.
- **Straight sign, crooked shim** (*channel*). The black plate and its text are level. Only the yellow wedge behind it leans. Lively, and still easy to read.
- **Draw only two corners** (*hud*). The eye completes the frame, and the panel stays light.
- **Thin means precise** (*hud*). Hairlines, light type, wide letter spacing on small labels. One bold paragraph breaks the spell.
- **Capitals, serifs and space** (*gilded*) read slowly, like an inscription. Centre the headings, but keep paragraphs aligned to the left.

## Things that went wrong

- A four-box flow chart wrapped to two columns on a phone, and an arrow ended up pointing at the wrong box. The shared steps now stack in full rows, and only the branches stay side by side.
- A schematic drawing in the sample guide looked neat and explained nothing. A short numbered list replaced it. Use a real photo or screenshot, or plain words.
- A decorative stripe crossed a white headline and swallowed it. Decoration now stays clear of text, or the text gets its own box.
- Grey text on a tinted dark page looks dirty. Secondary text here always carries some of the page's hue.
- `repeat(auto-fit, minmax(300px, 1fr))` gave three cards and one orphan. Raise the minimum until the row breaks where you want it.
- A display font with a single weight looks fine in English, while its Chinese or Japanese fallback comes out thin. Ask for the heavy weight and set `font-synthesis-weight: none`, so that only the fallback gets bolder.
