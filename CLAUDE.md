# MEL d.o.o. website

Single-page company site, live at https://mel-doo.com. Rebuilt in December 2026 from an old Bootstrap 3/jQuery template into a static Astro site, with the same sections, look and content. See `README.md` for commands and the map of where things are.

## Content rules

- The content is Croatian and stays Croatian, including form errors, button text and `aria-label`s. Code, comments and docs are in English.
- **Do not change the content**: no rewording, typo fixes, price corrections or replaced placeholders unless the owner asks for that specific change. The owner is a native Croatian speaker and has settled this, so don't raise it again as a suggestion.
  - Differences between `src/data/cjenik.json` and `public/data/cjenik.pdf` are known.
  - The Projekti placeholder texts ("Opis jalove 1 ...") are known, as are the photo names in `projekti.json` with no matching file. Missing photos are skipped on purpose.
- Work here is about modernizing and optimizing while keeping roughly the original functionality. When unsure how something should look or behave, compare with the original: `git show a062ea1:index.html` (also `style.css`, `js/main.js`).

## Architecture

- `src/pages/index.astro` puts together one component per section. Section ids (`home-page`, `proizvodi`, `projekti`, `cjenik`, `kontakt`) are the menu's link targets.
- Plain CSS in one file, `src/styles/global.css`, and small TypeScript modules in `src/scripts/`, started from `main.ts`. No UI framework, jQuery or plugins; keep it that way.
- The page must work without JavaScript. An inline script adds `.js` to `<html>`, and CSS that hides things for scripts to reveal is scoped to `.js` (all tab panels show without it).
- `tabs.ts` drives both Projekti and Cjenik through `data-tabs`, `data-tablist`, `data-tab` and `data-panel`.
- No third-party requests on page load: fonts are self-hosted, and YouTube (nocookie) loads only after a click.
- `public/process.php` is copied as is and runs on the host (LiteSpeed). It returns JSON when the request accepts it, otherwise a plain HTML page. It includes a honeypot field (`website`) and a limit of 5 messages per hour per IP.

## Behaviour to preserve

- Hero carousel: one photo at a time, fading every 4 s in an endless loop, with clickable arrows below. Hovering or clicking must not stop it. Hidden below 992px, as in the original.
- Proizvodi images are black and white, and turn to colour when the card is hovered.
- Price tables become cards below 768px, using `data-label` on each cell.
- The blues are darker than the original so that white text has enough contrast (at least 4.5:1).

## Gotchas

- A `class` on Astro's `<Picture>` goes on the inner `<img>`, not the `<picture>`. Grid or flex placement has to target `picture`.
- Keep `compressHTML: true` in `astro.config.mjs`. The default removed the spaces before links that start on a new line ("tvrtkeUnitronics").
- Don't run `astro dev` or a plain static server to test the form: it needs PHP. PHP isn't installed locally, but Docker is. Serve `dist/` with `php:8.3-cli-alpine` and set `sendmail_path` to a command that writes to a file, so no real mail is sent. Never submit test messages to the live site.

## Checking changes

There is no test suite. Run `npm run build`, then look at the result in Chrome at about 1440px and 390px wide. Check screenshots, not just class names or DOM state: overlapping photos once passed a DOM-only check. After moving or restructuring text, compare the words on the built page with the previous version.

## Deployment

Manual: upload the contents of `dist/`, including `.htaccess` and `_astro/.htaccess`. The HTTPS redirect in `.htaccess` has not been tested on the real server, and any `.htaccess` already there should be merged, not overwritten.

## Branches

- `main`: the old template version, which was the live site as of December 2026.
- `optimization`: the Astro rebuild.
- `projekti`: unfinished Projekti texts and photos (`images/projekti-jalova-*.jpg`) for the old template. It can't be merged into the rebuild. If asked to use it, move the content into `src/data/projekti.json` and `src/assets/`; its longer texts with lists and galleries will need `Projekti.astro` extended. That branch also removes the Proizvodi section, which the owner wants to keep.
