# Editing the site

All copy, links, phones and image choices live in `src/content/` as plain TypeScript objects with a
Mongolian (`mn`) and English (`en`) value side by side. Layout code never holds text. After editing,
run `npm run dev` and check http://localhost:3200/mn/ and /en/.

| To change | Edit | Notes |
|---|---|---|
| Corporate hero (title, statement, navigation) | `src/content/hero.ts` | Hero image comes from `sitePhotos.hero`; approved distributor statement references `company.distributorClaim`. |
| Company introduction, brand-history years | `src/content/company.ts` → `company` | `milestones` must match each brand's `since`. |
| Showrooms, service centre, hours, phones, maps | `src/content/company.ts` → `locations` | Omit `hours` if unconfirmed: the site then asks visitors to call. `map.precision: "pin"` only for verified coordinates. Brands that share a showroom can each have their own Google listing in `brandMaps`. |
| Services and which brands they cover | `src/content/company.ts` → `services` | List only brands the sources confirm. |
| A brand's text, headline, year, phone, showroom, links, photos | `src/content/brands.ts` | A link shows only with `live: true` (check it opens first). |
| Section headings and page introductions, SEO titles/descriptions | `src/content/pages.ts` | Descriptions: 50–170 characters (a test checks this). |
| Buttons, labels, menu words | `src/content/ui.ts` | |
| Section photos (story, about) | `src/content/photos.ts` | |

## Adding or replacing images and logos

1. Put the original in `assets/photos/` (or `assets/photos/brands/`) or `assets/logos/brand-<slug>.(svg|png)`.
2. Register it in `scripts/build-images.mjs` (`PHOTOS` or `LOGOS`), then run `npm run images`.
3. Reference the key from the content file and write an honest `alt` in both languages.
4. Record the source in `docs/content-sources.md`. Use approved photographs of the vehicle or location being described.

## Why some code looks the way it does

The code carries no comments, so the reasons live here.

- `src/components/CinematicWordmark.tsx`: the letters are drawn last to first, so each one slides out from behind the one before it.
- `src/components/CinematicHeroScene.tsx`: upright screens, tablets included, get their own film, framed so that each showroom sign stands above the logo. The picture is therefore held at its top edge, and that film carries no shading. The showroom changes are part of the film, so the page loads one file and needs no script for them. Visitors keep films and pictures for a week: give a changed file a new name.
- `src/components/BrandScrollHero.tsx`: a `#section` link can position the page before the hero shrinks, so it scrolls, resizes the hero and scrolls again in the same frame.
- `src/components/Image.tsx`: the phone widths in `sizes` are understated on purpose, so 3x screens stop at the 400, 800 and 1200px files.
- `src/content/registry.ts`: `factsReview` controls its parent brand record and is not listed as a second item.
- `src/lib/site.ts`: a Vercel preview can share the live address, so indexing opens only for a production deployment on the real domain.
- `scripts/fix-export-segments.mjs`: on Windows the Next.js 16 export nests segment files that the router requests by flat names. Without the rename, prefetches return 404 and links fall back to full page loads.
- `scripts/package-export.mjs`: paths reach PowerShell as environment values, never as command text.
- `scripts/serve-out.mjs`: video and PDF viewers seek with byte ranges.
- `scripts/verify-*-deployment.mjs`: the old receipt is deleted first, so a failed check cannot leave an earlier success behind. Never print CLI output, database contents, credentials or SQL values.

## Approval status

Every block has `status`: `draft` (web team), `sourced` (from Sain Motors' own material, not yet
approved for this site) or `approved` (content lead). Open any page with `?review` to outline drafts.
`npm run build:release` refuses to build until all registry records are `approved` and every brand has a usable supplied logo variant;
`npm run content:checklist` exports the review table to `docs/content-checklist.csv`.

The review table and release gate share `src/content/registry.ts`; new status-bearing nested content belongs in that registry. Do not maintain a second CSV list. The registry automatically includes all exports from `home.ts`; register any new content modules explicitly. Brand channels/phones/models/years/showroom facts are reviewed through `Brand.factsReview` (defaults to sourced until an explicit review is recorded). The CSV Owner and Approver columns are deliberately blank. Only an actual publication approval changes a typed source status; editing CSV alone does not change the site.

Use [the release workflow](production-release.md) for preview/release indexing, Apache templates, ZIP/checksums, backup and rollback. Current source gaps are recorded in [the 2026-10-22 review](content-review-2026-10-22.md).
