# MEL Website

Source of [mel-doo.com](https://mel-doo.com). Built with [Astro](https://astro.build) into static files; the contact form uses PHP.

## Development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev      # local server with live reload (the contact form needs PHP, so it does not send here)
npm run build    # production files in dist/
npm run preview  # view the production build
```

## Where things are

| What                 | Where                                                                          |
| -------------------- | ------------------------------------------------------------------------------ |
| Prices               | `src/data/cjenik.json` (one product per line), PDF in `public/data/cjenik.pdf` |
| Projects             | `src/data/projekti.json` (photo names refer to files in `src/assets/`)         |
| Products             | `src/data/proizvodi.json`                                                      |
| Page sections        | `src/components/`                                                              |
| Styles               | `src/styles/global.css`                                                        |
| Contact form handler | `public/process.php`                                                           |

In the price list, `\n` starts a new line within a cell.

## Deployment

Run `npm run build` and upload the contents of `dist/`, including the hidden `.htaccess` file, to the web root.
