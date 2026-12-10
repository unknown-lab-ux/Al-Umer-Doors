# Al Umer Doors Website

5 pages: Home, Doors, Portfolio, Feedback, Disclaimer. Plain HTML, CSS and JavaScript. All files sit in one folder (no sub folders).

## Files

| File | Purpose |
| --- | --- |
| index.html, doors.html, portfolio.html, feedback.html, disclaimer.html | The 5 pages (each has its own SEO title, description, keywords, h1) |
| style.css | All styles (colours are at the top: blue #1B56A5, green #2E9B4A) |
| doors.js | All designs, filters, categories, services, top designs and reviews |
| main.js | Header, footer, WhatsApp links, filters, forms, animations |

## Images (put them in the same folder, .png)

| Image | Name | Size |
| --- | --- | --- |
| Logo | logo.png | 1:1 |
| Hero background | hero.png | 9:16 |
| About / Why choose us | about.png | 16:9 |
| Door category cards | dc1.png to dc6.png (Fiber, Turkish, Melamine, ZRK, Malaysian, PVC) | 16:9 |
| Service cards | se1.png to se4.png (Manufacturing, Iron Gate, Polish, Fitting) | 16:9 |
| Fiber designs | ew010.png, ew012.png ... ew073.png, ew077.png ... ew106.png | 1:1 |
| Turkish | tk1.png to tk9.png | 1:1 |
| Melamine | ml1.png | 1:1 |
| Malaysian / ZRK (same design) | mz1.png | 1:1 |
| PVC | pvc1.png to pvc3.png | 1:1 |
| Beading | bd1.png to bd6.png | 1:1 |
| Fiber frame | ff1.png to ff3.png | 1:1 |
| Portfolio | p1.png to p30.png | any |

Fiber EW numbers: 010, 012, 014, 015, 016-018, 021-030, 032-035, 037-047, 053, 055-073 (52 designs) plus 077 onward.

## Add or change designs

Open `doors.js`:

- More fiber designs: change `FIBER_EXTRA = 30` (30 gives EW-077 to EW-106). Add the matching `ewXXX.png` images.
- More designs of another type: change the last number in the `add(...)` line, for example `add(['turkish'], 'Turkish', 'tk', 9)` becomes `12` for 12 Turkish designs.
- Reviews: edit `REVIEWS_HOME` and `REVIEWS_FEEDBACK`. The sample reviews are placeholders, replace them with real customer reviews.

## Change shop details

Open `main.js` and edit the `SHOP` block at the top (phone, email, TikTok, map, address). WhatsApp links are generated from the phone number automatically.

## Filters

Doors page: All, Fiber, Turkish, Malaysian, ZRK, Melamine, PVC, Beading, Fiber Frame. The Home page "View Designs" buttons open `doors.html?filter=fiber` (and turkish, melamine, zrk, malaysian, pvc) with that filter already applied.

## Publish

Upload all files to GitHub Pages (or any hosting). After buying the domain, add `<link rel="canonical" href="https://yourdomain.com/">` to each page head, and also add a sitemap.xml and robots.txt.
