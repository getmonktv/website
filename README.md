# MonkTV website

The public site of [MonkTV](https://github.com/getmonktv/MonkTV). Not online yet: no host has been chosen. Two
pages (home and questions), in English (`/`) and Italian (`/it/`), static, with no cookies or analytics.

```sh
pnpm install
pnpm dev      # http://localhost:4321/
pnpm build    # type check, then dist/
```

`dist/` is plain static files for any host. Once one is chosen, set its address as `site` in `astro.config.ts`: the
pages then get their canonical address, language alternates and link preview.

## Where things are

- `src/i18n.ts`: every word, in both languages, and the links. Change a text in both languages in the same commit.
- `src/components/Home.astro`, `Faq.astro`: the two pages; `src/pages/` only picks the language.
- `src/components/Monk.astro`, `MonkDefs.astro`, `src/styles/monk.css`: the monk, built from the app's own mark
  layers (`src/assets/mark/`, copies of the app's `docs/design/mark/` and `docs/design/brush/rule.svg`), in his moods
  and moving with the app's verbs (`docs/motion.md`): the launch on the home page (the ensō wiped in, the Play
  stamped, he wakes, then blinks), the logo's moods to try, the ring over the tour videos while they load, the footer's
  monk waking. Only opacity and transform; with reduced motion only fades.
- `src/scripts/site.ts`: the only script: sections rise into view, the moods, the footer's wake, the tour's ring.
  Without it every page reads the same, still.
- `src/styles/site.css`: the look, MonkTV's Ink & seal (`docs/design.md` in the app's repository): Paper by day,
  Night after dark, flat colour, Allo for all text, vermilion only inside the logo.
- `public/brand/`, `public/media/`: copies of the app repository's `docs/design/brand/` and `docs/media/`. Update them
  from there, never edit them here.

## Rules

- Say what MonkTV does in plain words, and only what is true today: the device list follows the app's README.
- Never name other apps as models or inspiration. Apps and services MonkTV works with (Stremio add-ons, Jellyfin,
  TMDB) are named where it uses them.
- MonkTV provides no content: the site never suggests otherwise.

## Licence

The code is under the [MPL-2.0](LICENSE). The MonkTV name and logo are not: see the app's
[TRADEMARKS.md](https://github.com/getmonktv/MonkTV/blob/main/TRADEMARKS.md). Allo is under the SIL Open Font
License 1.1 ([public/fonts/OFL.txt](public/fonts/OFL.txt)). The films in the screenshots are Blender Studio's open
movies, under CC BY ([credits](https://github.com/getmonktv/MonkTV/blob/main/docs/media/CREDITS.md)).
