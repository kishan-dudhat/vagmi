# Vagmi Fashions website

Frontend for [vagmifashions.in](https://vagmifashions.in): a static Next.js site (App Router, `output: "export"`)
hosted on Vercel or Netlify. Phase 1 is frontend only: there is no backend, checkout, payment, account or order system.
Nothing is stored in the browser (no localStorage, sessionStorage or cookies set by the site). Every enquiry
continues on WhatsApp.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 22). |
| `npm run dev` | Development server at http://localhost:3000. |
| `npm run build` | Production build. Static files go to `out/`. |
| `npm run preview` | Serve `out/` locally at http://localhost:3000 after a build. |
| `npm run typecheck` | TypeScript check. |
| `npm run lint` | ESLint. |
| `npm run images` | Optimise photos from `images-src/` into AVIF + WebP in `public/images/`. |

Both hosts publish the same static `out/` folder:

- **Vercel** reads `vercel.json`: it runs `npm run build`, publishes `out/`, redirects to trailing-slash URLs and sets the security and cache headers. Leave the project's Framework Preset on "Other" or "Next.js"; `vercel.json` sets the output folder either way. (Without it, Vercel's "Other" preset publishes `public/` only, so images load but every page is a 404.)
- **Netlify** reads `netlify.toml`, which does the same.

If you change the headers in one file, change the other to match.

## Where the content lives

All business content is in `src/data/`, so updating the site rarely needs component changes.

| File | Contents |
| --- | --- |
| `site.ts` | Name, URL, email, Instagram and the phone / WhatsApp number. |
| `brand.ts` | Announcement bar, brand story, promises. |
| `categories.ts` | The four collections with their SEO copy. |
| `products.ts` | Catalog. The current 12 entries are **flagged samples** (`isSample: true`). |
| `images.ts` | Every photo on the site (`photos`), with its widths, size and alt text. |
| `looks.ts` | The occasion tiles on the home page. |
| `navigation.ts` | Header, mobile menu and footer links. |

### Before going live

1. The phone and WhatsApp number (+91 98985 20977) is set once in `src/data/site.ts` (`phoneDigits`). Change it
   there and every link, label and the structured data follow.
2. Confirm the email address and Instagram handle in the same file.
3. Replace the sample products with real ones. For each confirmed design add its photos and price (or keep
   `price: null` for "Price on request") and set `isSample: false`. Sample pages are `noindex` and left out of
   the sitemap. Real ones are indexed automatically.

### Adding photos

1. Put originals in `images-src/<folder>/`, named descriptively in kebab-case, e.g.
   `images-src/products/kundan-choker-necklace-front.jpg`. Use at least 1600px on the long edge.
2. Run `npm run images`. It writes `public/images/<folder>/<name>-<width>.avif|webp` and prints an entry for each
   photo.
3. Paste the entry into `photos` in `images.ts`, replace the `alt` text with a real description, then use
   `pics("<key>")` in the product in `products.ts`. If the photo is not your own, add its photographer and
   licence to `images-src/SOURCES.md`.

### About the current photography

The photographs are free-to-use stock images (Unsplash License) that show jewellery in styles similar to
Vagmi's designs. They are **not photos of Vagmi's own stock**. Product pages say so and stay `noindex`
until real product photos replace them. Swap them as described above, and delete any stock photo that no
longer appears on the site (and its row in `images-src/SOURCES.md`).

## Structure

```
src/
  app/          routes, metadata, sitemap.ts, robots.ts, icons
  components/
    common/     buttons, media, dialog, breadcrumb, shared bands
    layout/     header, navigation, search, footer
    home/       home page sections
    products/   cards, grid, filters, gallery, product detail
    contact/    WhatsApp enquiry form
  data/         all site content (see above)
  hooks/        URL filter state (query string only)
  lib/          catalog filtering, SEO helpers, WhatsApp links
  styles/       design tokens and base styles
public/branding logo variants and favicon
brand-assets/   master logo file (not deployed)
scripts/        image optimisation
```

## Phase 2 (needs a backend)

Online checkout and payment, customer accounts, order placement and tracking, inventory and stock,
admin/content management, shipping integration, newsletter sign-up, email automation, a live Instagram feed,
and a cart or wishlist with saved state.
