# OCC Canada

Static Astro site with English and Bangla pages. Use Node 24 and npm. Run `npm ci` after cloning, then `npm run dev` for local editing. Run `npm test` to build and check internal links, assets, language routes and calendar times. Use `npm run preview` to serve the build.

## Updating the site

- Edit **src/content/event.json** for the featured Mela, venue, vendor list, phone and email. The home page, upcoming listing, event details and calendar draw from this file. Keep the Toronto time offset in the start and end fields. January uses -05:00.
- Edit **src/content/pages.json** for the archive, About, Contact and service pages. Each text pair is English first, Bangla second. Keep both translations in sync.
- Replace **public/occ.svg** with the official logo when available. The current version is a vector redraw. The original promotional posters are not embedded. The skyline and four category images are generated illustrations.
- Other interface labels and archive placeholders live in **src/pages/[...path].astro**. The site currently supports one featured upcoming event. When the Mela ends, update the listings and move its details to the archive manually.
- Review changes locally, run the tests and commit. No admin login or database is required.

## Hosting later

Publish the contents of `dist/` after `npm run build` for a custom domain. For GitHub Pages at /occ/ use `SITE_BASE=/occ/ npm test` instead. Change the path to match your repository. Deployment is not configured. A Git push alone will not publish the site until hosting automation is set up.
