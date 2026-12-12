# Salvation Shopify theme (v0.1, home page only)

Upload: zip the contents of this `theme/` folder (layout, templates, sections, snippets, assets, config, locales at the zip root) and add it under Online Store > Themes > Add theme > Upload zip file.

## What is here
- `sections/home-video-grid.liquid` – full-screen looping night-vision video (fixed behind the page) with a grid of product cut-outs. No titles or prices; each image links to its product. The grid is OFF by default (blank page with only the video) until "Show product grid" is ticked and a collection is chosen. Settings: show product grid, collection, products to show (default 12), columns desktop/mobile (4/2), optional Shopify-hosted video, fallback image, darken overlay.
- `sections/header.liquid` + `header-group.json` – hamburger left, dithered SALVATION wordmark centre, bag right. Floats over the video on the home page. Hamburger opens a slide-out menu from the chosen navigation menu.
- `assets/night-vision.mp4` – the Firefly clip, audio removed and re-encoded (1.3 MB to 140 KB). `night-vision-poster.jpg` is its first frame.
- `assets/salvation-logo-light.png` / `-dark.png` – wordmark trimmed; light is the inverted version for the green background.
- `../theme-uploads/favicon-a-monogram.png` – the A monogram, to pick in Theme settings > Brand > Favicon.

## Guesses (marked, to confirm)
- Product images must be transparent PNG cut-outs so the video shows through.
- Grid links to the product page; small zoom on hover.
- Mobile shows 2 columns.
- Hamburger opens a white slide-out menu (items from the "main-menu" navigation).
- Bag icon goes to the cart page (no cart drawer yet).
- Font is a system monospace until a brand font is chosen.

## Not yet built
Product, collection, cart, page and search templates (those pages will render blank until added).
