# Image guide

**18 images are missing.** Put each one in the folder below under the exact name given. The placeholder then disappears by itself; there is no code to edit.

- All images live in `src/images/`. The placeholder on the page shows the path inside that folder, e.g. `obszary/rodo.jpg`.
- The extension can be `.jpg`, `.jpeg`, `.png`, `.webp` or `.avif`. Only the name before the dot matters.
- Don't resize or compress. Large originals are fine; the build makes small WebP versions.
- Images are cropped to fill their frame, so keep the subject near the centre.
- To replace an image that already exists, delete the old file first. Two files with the same name and different extensions would compete.
- If a new image doesn't show up locally, restart `npm run dev`.

## 1. Main images (3)

| File in `src/images/` | Where it appears | Suggested size | Original file name |
| --- | --- | --- | --- |
| `strona-glowna-1.jpg` | Home page, right side of the top section (darkened, hidden on phones) | 1200 × 1400, portrait or square | `dmitry-mashkin-n5fp98wt6h8-unsplash.jpg` |
| `strona-glowna-2.jpg` | Home page, wide band behind the blue box (the box covers the upper left) | 1920 × 1000 | `zdjecie-do-glownej-strony-albo-o-kancelarii-2.jpg` |
| `kancelaria.jpg` | Kontakt, Specjalizacja and Publikacje (darkened on the last two) | 1600 × 1000 | `3-jopek.jpeg` |

## 2. Practice areas (13)

Each image is used twice: in the round tile on the home page (not Kosmetyki, which never had a tile) and next to the text on its own page. Suggested size: 1200 × 900.

| File in `src/images/` | Practice area |
| --- | --- |
| `obszary/obsluga-branzy-fmcg.jpg` | Obsługa branży FMCG |
| `obszary/obsluga-agencji-marketingowych.jpg` | Obsługa agencji marketingowych |
| `obszary/obsluga-e-commerce.jpg` | Obsługa e-commerce |
| `obszary/prawo-zywnosciowe.jpg` | Prawo żywnościowe |
| `obszary/kontrole-inspekcji.jpg` | Kontrole Inspekcji |
| `obszary/marketing-i-reklama.jpg` | Marketing i reklama |
| `obszary/promocje-i-konkursy.jpg` | Promocje i konkursy |
| `obszary/znaki-towarowe.jpg` | Znaki Towarowe |
| `obszary/rodo.jpg` | RODO |
| `obszary/konsumenci.jpg` | Konsumenci |
| `obszary/prawo-autorskie.jpg` | Prawo autorskie |
| `obszary/pasze-i-karmy.jpg` | Pasze i Karmy |
| `obszary/kosmetyki.jpg` | Kosmetyki |

## 3. Images inside an article (2)

These two are not stock photos. The article "Pasikoniki atakują…" discusses the insect label proposed in a draft regulation, and these were the graphics it refers to. Use the graphics from the draft (Ministry of Agriculture, November 2023), or delete the `<Zdjecie … />` lines from `src/content/artykuly/owadywzywnosci.mdx`.

| File in `src/images/` | What it showed |
| --- | --- |
| `aktualnosci/owadywzywnosci-1.jpg` | The proposed graphic symbol (`pasikonik.jpg`) |
| `aktualnosci/owadywzywnosci-2.jpg` | The text-only message suggested instead (`pasikonik2.jpg`) |

## Already recovered from the archive

Logo, favicon, the news page header, all 11 article covers and the two images inside "Szynka wegańska…".
