# MonkTV website

The public site of [MonkTV](https://github.com/getmonktv/MonkTV), to be served at https://getmonktv.github.io/website/
(the repository is private until MonkTV goes public: not online yet). Two
pages (home and questions), in English (`/`) and Italian (`/it/`), static, with no JavaScript, cookies or analytics.

```sh
pnpm install
pnpm dev      # http://localhost:4321/website/
pnpm build    # type check, then dist/
```

Every push to `main` builds the site (`.github/workflows/deploy.yml`); it is published to GitHub Pages only by hand
(Actions › Deploy › Run workflow), once the repository is public and Pages uses GitHub Actions as its source.

## Where things are

- `src/i18n.ts`: every word, in both languages, and the links. Change a text in both languages in the same commit.
- `src/components/Home.astro`, `Faq.astro`: the two pages; `src/pages/` only picks the language.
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
