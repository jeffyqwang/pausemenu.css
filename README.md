# pausemenu.css

**Five page themes in the spirit of game menus. Same HTML, one CSS file, no JavaScript.**

[Live demo](https://jeffyqwang.github.io/pausemenu.css/) · [Sample guide](https://jeffyqwang.github.io/pausemenu.css/guide.html) · [Design notes](docs/design-notes.md) · [简体中文](README.zh-CN.md)

![Demo: the same page switches between five themes: midnight, heist, channel, hud and gilded](docs/demo.gif)

Changing the theme does more than swap colours. Layout, list numbering, shapes and decoration all change, while the markup stays the same.

![Four of the themes side by side: heist, channel, hud and gilded](docs/themes.png)

## Use it

Download [`pausemenu.css`](pausemenu.css) (about 10 KB gzipped) and link it:

```html
<link rel="stylesheet" href="pausemenu.css">

<body class="pm" data-theme="midnight">
  <main class="pm-page">
    <h2 class="pm-title">Latest</h2>
    <ol class="pm-list">
      <li><a href="/post"><small>Notes</small><strong>A title</strong><time>2026-12-22</time></a></li>
    </ol>
    <a class="pm-btn pm-primary" href="/start">Start</a>
  </main>
</body>
```

To switch themes, change `data-theme`. That is all.

## Themes

| `data-theme` | Look | Good for | Font |
|---|---|---|---|
| `midnight` | One blue, slanted blocks, huge italic numbers, a yellow moon | Blogs, personal sites | Rajdhani |
| `heist` | Black, white and red, crooked stickers, halftone dots | Events, portfolios, short copy | Anton |
| `channel` | Yellow and black, television screens, warning tape | Hobby pages, playful tools | Rajdhani |
| `hud` | Hairlines, light type, corner brackets | Dashboards, documentation | Exo 2 |
| `gilded` | One gold on near-black, serifs, Roman numerals | Essays, book notes | Cinzel, Noto Serif |

Fonts are not included. All of them are free on Google Fonts, and [`index.html`](index.html) has a link that loads the lot. Without them you get system fonts. Chinese and Japanese text falls back to the heavy, light or serif system font that suits the theme.

## Components

| Class | What it is |
|---|---|
| `pm-page` | Centred column with spacing between sections |
| `pm-bar`, `pm-brand`, `pm-nav`, `pm-switch` | Top bar, site name, navigation, segmented switch. Mark the current item with `aria-current` or `aria-pressed="true"` |
| `pm-hero`, `pm-readout`, `pm-headline` | Opening section with a big number and a headline |
| `pm-title` | Section heading |
| `pm-list` | Numbered list of links: `01`, `LOG 01` or `I`, depending on the theme |
| `pm-panel`, `pm-tag`, `pm-btn` | Panel, tag, button. Add `pm-primary` for the main one |
| `pm-gauge` | Label with a native `<progress>` |
| `pm-field`, `pm-check` | Form fields, checkbox |
| `pm-prose` | Long text: headings, quotes, tables, code |
| `pm-stack`, `pm-row`, `pm-split`, `pm-footer` | Layout helpers and footer |

[`index.html`](index.html) uses every one of them, so copy from there.

### Long pages

For guides, documentation and explainers. [`guide.html`](guide.html) is a complete example with a calculator.

![The sample guide in two themes, heist and hud](docs/guide.png)

| Class | What it is |
|---|---|
| `pm-toc` | Contents bar that stays at the top |
| `pm-legend` | Numbered key for a picture |
| `pm-steps` | Timeline: a row on wide screens, a column on narrow ones |
| `pm-flow`, `pm-step`, `pm-fork` | Flow chart with branches. Arrows keep pointing at the right box on a phone |
| `pm-bars` | Bars to compare numbers. Set `--pm-value` from 0 to 100 |
| `pm-note` | The one thing a reader must not miss |
| `pm-fold` | Folded section, a native `<details>` |
| `pm-table` | Table that turns into small blocks on narrow screens. Put the column name in `data-label` on each cell |
| `pm-stats`, `pm-choices` | Big live numbers, and cards to pick from, for calculators |
| `pm-grid` | Equal columns |

The stylesheet has no JavaScript. The calculator and the "how much do you know" switch are a few lines in `guide.html`. For drawings that change with the theme, use the tokens inside an inline SVG: `fill="var(--pm-block)"`.

## Make it yours

Colours and fonts are custom properties:

```css
.pm[data-theme="midnight"] {
  --pm-accent: #ffb3d9;
  --pm-block: #b3186d;
}
```

## Good to know

- Dark only.
- Text in the demo has a contrast of at least 4.5:1, or 3:1 for large text. Focus is always visible, and transitions stop when the system asks for reduced motion.
- Checked in Chrome at 1280 and 390 px. **Not checked in Firefox or Safari yet.** It relies on `:is()`, `:where()`, `isolation` and `clip-path`, which all current browsers support.
- Give `<html>` a `lang`, so that Chinese and Japanese text gets the right glyphs.

`node tests/check.mjs` checks contrast, sideways overflow and clipped text on both pages and in all five themes with your local Chrome, and saves screenshots. It needs nothing else.

## Credits

The themes take their mood from the menus of role-playing and science-fiction games. All CSS and shapes were made for this project. It contains no logos, characters, screenshots, icons or fonts from any game, and is not affiliated with any game or publisher.

## License

[MIT](LICENSE)
