# Kancelaria Radcy Prawnego Tomasz Jopek – website

Static rebuild of the old kancelaria-jopek.pl (Joomla + Gridbox) website made with [Astro](https://astro.build).
The output is plain HTML/CSS with a few lines of JavaScript (menu, fade-ins). There is no PHP, no database and no admin panel, so there is nothing left to hack.

- Layout, colours (`rgb(27,93,143)` blue, light-blue sections) and fonts (Chivo, Slabo 27px, Prata, Roboto) follow the original theme.
- Fonts are **self-hosted** (no Google Fonts CDN, which avoids the GDPR issue of sending visitors' IPs to Google).
- Removed: *Szkolenia*, *Newsletter*, *Aktualności i publikacje* (news/articles), the contact form and the cookie banner. Without forms, analytics or third-party scripts the site sets no cookies.
- Old URLs are kept (`/obszary-doradztwa/rodo/`, `/specjalizacja/`, `/kontakt/` …), so existing links and Google results keep working. Old `/news/...`, `/szkolenia/` and `/newsletter/` addresses show the site's 404 page.

---

## 1. Running locally

Requirements: **Node.js 22.12 or newer** (check with `node -v`; download from https://nodejs.org).

```bash
cd kancelaria-jopek
npm install          # first time only
npm run dev          # development server with live reload
```

Open **http://localhost:4321/**. Changes to files show up in the browser immediately. Stop the server with `Ctrl+C`.

To test the production build (exactly the files that get published):

```bash
npm run build        # generates the static site into dist/
npm run preview      # serves dist/ at http://localhost:4321/
```

Optional: to simulate GitHub Pages' sub-folder URL locally:

```bash
BASE_PATH=/kancelaria-jopek npm run build && npm run preview
# then open http://localhost:4321/kancelaria-jopek/
```

## 2. Publishing on GitHub Pages

A ready workflow is in `.github/workflows/deploy.yml`; it builds and deploys on every push to `main`.

1. Create a repository on GitHub (e.g. `kancelaria-jopek`).
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Nowa strona kancelarii"
   git branch -M main
   git remote add origin https://github.com/<USER>/kancelaria-jopek.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: _GitHub Actions_**.
4. Open the **Actions** tab and wait for *Deploy to GitHub Pages* to go green (rerun it if the first run happened before step 3).
   The site will be at `https://<USER>.github.io/kancelaria-jopek/`.

The base path (`/kancelaria-jopek/`) is detected automatically, so you don't need to configure anything.
**Custom domain** (e.g. kancelaria-jopek.pl): add it under *Settings → Pages → Custom domain*, set the DNS records GitHub shows you, and re-run the workflow. The site then switches to the root path automatically.

## 3. Contact details (phone, e-mail, LinkedIn)

All contact data lives in **one file: `src/config.ts`**. It is used in the header, the footer and on the *Kontakt* page.

```ts
phone: '+48 000 000 000',
email: 'kontakt@example.com',
linkedin: 'https://www.linkedin.com/in/TWOJ-PROFIL/',
address: { line1: 'ul. Katowicka 67a/9', line2: '61-131 Poznań' },
officeHours: 'poniedziałek – piątek, 9:00 – 17:00',
```

Set any value to `''` to hide it. For reference, the archived site had: phone `+48 783 368 170`, e-mail `kancelaria@kancelaria-jopek.pl`, LinkedIn `https://pl.linkedin.com/in/tomasz-jopek-ba37b386`. The address above also comes from the archive, and the office hours are made up, so please check both.

## 4. Images – what to put where

All images are in **`public/images/`**. To replace a placeholder, **overwrite the file with your photo using exactly the same name** (JPG, ideally under 400 KB; https://squoosh.app is handy for compressing). Every placeholder shows its own path and the recommended size, so you can also spot missing images by browsing the site.

Photos are cropped automatically (`object-fit: cover`), so the sizes are recommendations, not requirements. Keep the subject near the centre.
The two home-page photos are the exception: on `home/hero.jpg` (white gradient) and `home/wspolpraca.jpg` (blue gradient) the left ~50% is covered by the gradient behind the text, so place the subject on the **right**.

| File (in `public/images/`) | Status | Recommended size | Where it is used |
|---|---|---|---|
| `home/hero.jpg` | ⚠️ placeholder | 1920×1080 | Home – hero photo on the right (left part is covered by a white gradient) |
| `home/wspolpraca.jpg` | ⚠️ placeholder | 1920×1080 | Home – "Współpraca..." section; the left part is covered by a blue gradient, so keep the subject on the right |
| `strony/kontakt.jpg` | ⚠️ placeholder | 900×1200 (portrait) | Kontakt – photo on the right |
| `strony/specjalizacja.jpg` | ⚠️ placeholder | 900×1200 (portrait) | Specjalizacja – photo on the right |
| `logo.png` | ✅ from archive | — | Logo (header + footer) |
| `obszary/obsluga-branzy-fmcg.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Obsługa branży FMCG” – round card on home + photo on its page |
| `obszary/obsluga-agencji-marketingowych.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Obsługa agencji marketingowych” – round card on home + photo on its page |
| `obszary/obsluga-e-commerce.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Obsługa e-commerce” – round card on home + photo on its page |
| `obszary/prawo-zywnosciowe.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Prawo żywnościowe” – round card on home + photo on its page |
| `obszary/kontrole-inspekcji.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Kontrole Inspekcji” – round card on home + photo on its page |
| `obszary/marketing-i-reklama.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Marketing i reklama” – round card on home + photo on its page |
| `obszary/promocje-i-konkursy.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Promocje i konkursy” – round card on home + photo on its page |
| `obszary/znaki-towarowe.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Znaki Towarowe” – round card on home + photo on its page |
| `obszary/rodo.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „RODO” – round card on home + photo on its page |
| `obszary/konsumenci.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Konsumenci” – round card on home + photo on its page |
| `obszary/prawo-autorskie.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Prawo autorskie” – round card on home + photo on its page |
| `obszary/pasze-i-karmy.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Pasze i Karmy” – round card on home + photo on its page |
| `obszary/kosmetyki.jpg` | ⚠️ placeholder | 1000×1000 (square) | Obszar „Kosmetyki” – photo on its page (no home card, as on the old site) |

To use a different file name or a PNG, change the `image:` line in the area's Markdown file (`src/content/...`). For the home, Kontakt and Specjalizacja photos, edit the `.astro` page.

## 5. Editing content

| What | Where |
|---|---|
| Home page texts | `src/pages/index.astro` |
| Obszary doradztwa (13 areas) | `src/content/obszary/*.md`. `order` sets menu order; `showOnHome: false` hides the home card (as on the old site, *Kosmetyki* has no card) |
| Specjalizacja, Polityka prywatności, Regulamin | `src/content/pages/*.md` |
| Kontakt page text | `src/pages/kontakt.astro` |
| Menu | `src/components/Nav.astro` |
| Footer | `src/components/Footer.astro` |
| Colours / fonts | `src/styles/global.css` (`:root` variables) |

## 6. Content status

All remaining pages were archived and migrated in full: the home page, all 13 *Obszary doradztwa* pages, *Specjalizacja*, *Polityka prywatności* and *Regulamin*. *Kontakt* has new copy. There is no lorem ipsum left on the site.

The *Aktualności i publikacje* section was removed. Only 11 of its 48 articles survived in the archive; those 11 (Markdown and photos) are saved in `../kancelaria-jopek-artykuly-backup/`, outside this project, in case you ever want the section back.

### ⚠️ Please review the legal documents
*Regulamin* and *Polityka prywatności* were copied word for word from the old site. They still describe the **contact form, the newsletter and cookie tools (TermsFeed/Cookiebot)**, none of which exist any more. They also mention the old hosting/processing setup. Please update them. The new site sets no cookies and collects no data itself; GitHub Pages (the host) keeps standard server logs.

## 7. Project structure

```
public/images/          photos (see section 4)
src/config.ts           contact data
src/content/            Markdown content (obszary, pages)
src/pages/              routes: index, kontakt, specjalizacja, [page] (legal pages),
                        obszary-doradztwa/[slug], 404
src/layouts/            Base (header/footer), ContentPage (banner + text + photo)
src/components/         Header, Nav, Footer, PageBanner, ContactBox, Icon
.github/workflows/      GitHub Pages deployment
```

## 8. Dependency security note (`overrides` in package.json)

`package.json` contains an `overrides` section that forces patched versions of `css-what` (8.1+), `domutils` (4.1.2+) and `css-select` (7+).
They are used only by `svgo` (Astro's SVG optimiser, at build time), and even the newest `svgo` 4.1.0 still requests the old, vulnerable versions.
The override was tested: svgo works and the generated site is byte-for-byte identical.
Once a newer `svgo`/`astro` depends on the fixed versions itself, the `overrides` section can be deleted.
Don't run `npm audit fix --force`: it "fixes" this by downgrading Astro from 7 to 5, which breaks the project.
