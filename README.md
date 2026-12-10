# Al Umer Doors Website

Door manufacturer, Bhalwal (since 1992). Plain HTML, CSS and JavaScript. No build step needed.
Built from the Pak Fiber Doors site: same layout, cards, animations and colours.

## Files
| File | What it does |
| --- | --- |
| `index.html` | Home (hero, stats, Our Doors, Services, door comparison, about, why choose us, top designs, steps, reviews, CTA) |
| `doors.html` | All 105 designs, 9 filter chips, design search, lightbox |
| `portfolio.html` | 30 project photos in a mixed grid with lightbox |
| `feedback.html` | Rating / Complaint / Appreciation forms that open WhatsApp, plus reviews |
| `disclaimer.html` | Website disclaimer |
| `style.css` | All styling. Colours are at the top in `:root` |
| `script.js` | Navbar, footer, WhatsApp numbers, animations, lightbox (shared by all pages) |
| `reviews.js` | Review data for Home and Feedback pages |
| `sitemap.xml`, `robots.txt` | SEO files |

## Images to upload (same folder as the HTML files, all `.png`)
| Image | Name | Size |
| --- | --- | --- |
| Logo | `logo.png` | 1:1 |
| Hero background | `hero.png` | 9:16 |
| About section | `about.png` | 16:9 |
| Our Doors cards | `dc1.png` Fiber, `dc2.png` Turkish, `dc3.png` Melamine, `dc4.png` ZRK, `dc5.png` Malaysian, `dc6.png` PVC | 16:9 |
| Service cards | `se1.png` Manufacturing, `se2.png` Iron Gate, `se3.png` Polish, `se4.png` Fitting | 16:9 |
| Fiber designs | `ew010.png`, `ew012.png` ... `ew073.png` (52 designs), then `ew077.png` ... `ew106.png` (30 designs) | 1:1 |
| Turkish | `tk1.png` to `tk9.png` | 1:1 |
| Melamine | `ml1.png` | 1:1 |
| Malaysian and ZRK (same design) | `mz1.png` | 1:1 |
| PVC | `pvc1.png` to `pvc3.png` | 1:1 |
| Beading | `bd1.png` to `bd6.png` | 1:1 |
| Fiber frame | `ff1.png` to `ff3.png` | 1:1 |
| Portfolio | `p1.png` to `p30.png` | any |

Fiber numbers: 010, 012, 014, 015, 016-018, 021-030, 032-035, 037-047, 053, 055-073, then 077 onward.
Home "Top Designs" uses `ew010.png`, `ew016.png`, `tk1.png`, `pvc1.png`.
Missing images simply show an empty placeholder until you upload them.

## Common edits
- **WhatsApp numbers:** top of `script.js` (`WA` for business, `DEV_WA` for the developer button).
- **Add / change designs:** top of the script in `doors.html`. `FIBER_EXTRA = 30` gives EW-077 to EW-106, change it to add more. `TURKISH`, `MELAMINE`, `MALAYSIAN_ZRK`, `PVC`, `BEADING`, `FRAMES` hold the other counts.
- **Reviews:** `reviews.js`. The current entries are SAMPLE placeholders. Replace them with real customer messages before going live.
- **Stats:** `data-c` and `data-s` on the numbers in the stats section of `index.html` (the 10,000+ doors figure is an estimate, set the real one).
- **Top designs on Home:** the `TOP` array in the script at the bottom of `index.html`.

## Filters and links
Doors page chips: All, Fiber, Turkish, Malaysian, ZRK, Melamine, PVC, Beading, Fiber Frame. Malaysian and ZRK share one design, so it shows under both. The Home cards link to `doors.html#fiber`, `#turkish`, `#melamine`, `#zrk`, `#malaysian`, `#pvc` (also `#beading`, `#frame`) and open with that filter applied.

## Domain
The pages use `https://alumerdoors.com/` as a placeholder in canonical, Open Graph, sitemap and robots. Once the real domain is decided, find and replace `alumerdoors.com` in all files.

## Deploy (GitHub Pages)
1. Upload all files and images to the repo root.
2. Settings > Pages > Deploy from branch `main` / root.
3. Custom domain: add it in Pages settings and point the domain's DNS to GitHub Pages.

## SEO checklist after launch
1. Add the site in Google Search Console and submit `sitemap.xml`.
2. Claim the Google Business Profile (Bhalwal) and add the website link.
3. Keep image `alt` text and page titles when editing.
