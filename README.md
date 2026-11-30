# Larkspur Outfitters (fictional demo site)

A 4-page static website for a **fictional** outdoor gear company, built for testing cookie consent and banner tools.

## Pages
- `index.html`: Home
- `shop.html`: Product grid
- `about.html`: Company story + contact/newsletter form (demo only, nothing is sent)
- `privacy.html`: Sample privacy policy, cookie table, and a cookie debug panel

## Fake tracking scripts (`js/`)
Each consent category has its own file so it can be blocked by URL or category:

| File | Category | Sets |
|------|----------|------|
| `essential.js` | Essential | `lk_session` cookie |
| `analytics.js` | Analytics | `lk_analytics_id` cookie |
| `marketing.js` | Marketing | `lk_ad_pixel` cookie |
| `personalization.js` | Personalization | `lk_recently_viewed` in localStorage |

They only set first-party test values in the browser. No data leaves the page.

## Adding your consent script
Paste it as the first script in `<head>` on every page, where the `CONSENT SCRIPT GOES HERE` comment is.

## Publishing with GitHub Pages
1. Upload all files (keep the `js/` folder) to a repository.
2. Go to **Settings > Pages**, set the source to the `main` branch, root folder.
3. Your site will be live at `https://<username>.github.io/<repo>/`.
