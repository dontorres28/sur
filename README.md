# SUR.

Online store for **SUR.** — premium athletic and outdoor apparel from the South (*Para el Sur*).

A static storefront: no build step, no backend. Open `index.html` or host the folder anywhere (GitHub Pages works as-is).

## Stack

- `index.html` / `styles.css` / `app.js` — vanilla, three files.
- [Satoshi](https://www.fontshare.com/fonts/satoshi) (the brand typeface) via Fontshare.
- Cart state in `localStorage`. Product imagery is CSS/SVG art generated from the brand's washes, so there are no image assets to manage.

## Design

Built from the SUR Brand Book (palette, Satoshi, the three departments Outdoor / Performance / Club, positioning) and three moves from Apple's product pages:

- **Squircles** — `corner-shape: squircle` behind an `@supports` guard, normal rounded corners everywhere else.
- **Tactile scroll reveals** — CSS `animation-timeline: view()`, off under `prefers-reduced-motion`, visible by default where unsupported.
- **One idea per scroll** — hero, departments, collection, positioning, join: each section lands on its own.

Navy / black / natural carry the identity; sky blue `#6FA8DC` is the single accent, used selectively.

## Running it

```bash
# any static server, e.g.
python3 -m http.server
```

Then open http://localhost:8000.

## Not included (demo scope)

Checkout is a stub — no payment is processed. Wire Stripe or a Shopify Buy Button into `app.js` (`#checkout` handler) to go live.
