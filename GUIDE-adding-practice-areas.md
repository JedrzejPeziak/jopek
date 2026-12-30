# How to add a new practice area ("Obszar doradztwa")

*Wersja polska: [`PORADNIK-dodawanie-obszarow.md`](PORADNIK-dodawanie-obszarow.md)*

This guide shows how to add a new area of practice, for example *Prawo pracy*.
You only do it **once**, and the website updates itself in four places:

1. a new **card** in the grid on the home page,
2. a new item in the **"Obszary doradztwa" menu** (top of every page),
3. a new item in the list on the **Specjalizacja** page,
4. a new **page** for the area itself, with its text and photo.

**You need:** access to the website's GitHub account, the text for the new area, and one photo.
**You don't need:** to install anything. Everything is done in a web browser.
**Time:** about 10 minutes, plus 2–3 minutes for the website to update.

---

## Before you start: prepare two things

### 1. Choose a short "web name" for the area

It becomes the page address (for example `.../obszary-doradztwa/prawo-pracy/`) and the file names.

Rules:
- only **small letters**, numbers and **hyphens** (`-`) instead of spaces
- **no Polish letters**: write `a c e l n o s z z` instead of `ą ć ę ł ń ó ś ź ż`
- no spaces, dots or other symbols

| Area name | ✅ Good web name | ❌ Wrong |
|---|---|---|
| Prawo pracy | `prawo-pracy` | `Prawo pracy`, `prawo_pracy` |
| Umowy handlowe | `umowy-handlowe` | `umowy handlowe` |
| Ochrona środowiska | `ochrona-srodowiska` | `ochrona-środowiska` |

In this guide we use **`prawo-pracy`**. Replace it with your own web name everywhere.

### 2. Prepare the photo

- A **JPG** file, ideally **square**, about **1000 × 1000 pixels**.
- Keep the subject in the **middle**: on the home page the photo is cut into a circle.
- **Rename the file on your computer** to your web name + `.jpg`, e.g. **`prawo-pracy.jpg`**.
  It must match exactly (small letters, `.jpg` not `.jpeg` or `.JPG`).
- Tip: if the photo is very large (over 1 MB), shrink it first at https://squoosh.app, which is free and runs in the browser.

---

## Step 1: Upload the photo

1. Log in to **https://github.com** and open the website's repository (e.g. `kancelaria-jopek`).
2. Click the folders one by one: **`public`** → **`images`** → **`obszary`**.
   You will see the photos of the other areas (`rodo.jpg`, `konsumenci.jpg`, …).
3. Click the **"Add file"** button (top right) → **"Upload files"**.
4. Drag your photo (`prawo-pracy.jpg`) into the window, or click "choose your files".
5. Scroll down and click the green **"Commit changes"** button.

> Don't have a photo yet? You can skip this step and do it later (same steps).
> Until then, the card shows a plain light-blue circle. Nothing breaks.

## Step 2: Create the page for the area

1. Go back to the main page of the repository (click its name at the top).
2. Click the folders: **`src`** → **`content`** → **`obszary`**.
   You will see one file per area (`rodo.md`, `konsumenci.md`, …).
3. Click **"Add file"** → **"Create new file"**.
4. In the **file name** box at the top, type your web name + `.md`, e.g. **`prawo-pracy.md`**.
5. In the big box below, **copy and paste this template**:

```
---
title: "Prawo pracy"
order: 14
image: "obszary/prawo-pracy.jpg"
---
Tu wpisz pierwszy akapit opisu.

Tu wpisz drugi akapit. Zostaw pustą linię między akapitami.

Specjalizujemy się w kwestiach takich jak:

- pierwszy punkt listy,
- drugi punkt listy,
- trzeci punkt listy.
```

6. Change the template (details in the next section):
   - `title`: the name shown on the card, in the menu and on the page (Polish letters are fine here),
   - `order`: the position (see "Choosing the position" below),
   - `image`: replace `prawo-pracy` with your web name (keep `obszary/` and `.jpg`),
   - the text below the second `---` line: your description.
7. Scroll down and click **"Commit changes"**, then click **"Commit changes"** again in the small window.

That's it. Go to **Step 3** to check that the website was updated.

---

## Filling in the template: the rules that matter

The top part, between the two `---` lines, is the **settings block**. It is strict:

| ✅ Do | ❌ Don't |
|---|---|
| Keep both `---` lines exactly as they are | Delete or change the `---` lines |
| Keep the words `title:`, `order:`, `image:` and the space after the colon | Translate or remove them |
| Keep the title inside straight quotes: `"Prawo pracy"` | Use straight quotes **inside** the title: `"Prawo "nowe""` breaks the page |
| For quotes inside the title, use Polish ones: `"Prawo „nowe”"` | |
| `order:` is just a number: `order: 14` | `order: "14"` or `order: czternaście` |

The text part (below the second `---`) is forgiving. Useful formatting:

| You type | Result on the website |
|---|---|
| an empty line between paragraphs | a new paragraph |
| `**ważne słowa**` | **ważne słowa** (bold) |
| `- punkt` at the start of a line | a bullet point |
| `[Kontakt](/kontakt/)` | a link to the Kontakt page |
| `[tekst](https://adres-strony.pl)` | a link to another website |

Tip: the easiest way to get the style right is to open an existing area
(e.g. `prawo-zywnosciowe.md`), look at how it's written, and copy the pattern.

### Choosing the position (`order`)

Areas are sorted by this number, both in the menu and on the home page. Current numbers:

| order | Area | | order | Area |
|---|---|---|---|---|
| 1 | Obsługa branży FMCG | | 8 | Znaki Towarowe |
| 2 | Obsługa agencji marketingowych | | 9 | RODO |
| 3 | Obsługa e-commerce | | 10 | Konsumenci |
| 4 | Prawo żywnościowe | | 11 | Prawo autorskie |
| 5 | Kontrole Inspekcji | | 12 | Pasze i Karmy |
| 6 | Marketing i reklama | | 13 | Kosmetyki |
| 7 | Promocje i konkursy | | | |

- **At the end:** use the next free number, e.g. `order: 14`.
- **Between two areas:** use a number with a dot in between. `order: 4.5` goes between
  *Prawo żywnościowe* (4) and *Kontrole Inspekcji* (5). You don't have to renumber anything.

### Home page: only some areas need a card

The home page shows cards **4 per row** (on a computer). There are 12 cards now (3 full rows);
*Kosmetyki* is in the menu but deliberately has no card. A 13th card would sit alone on a new row.

To keep a new area **in the menu but not on the home page**, add this line to the settings block:

```
showOnHome: false
```

(for example under the `image:` line). To show it again, delete the line or change `false` to `true`.
This is also how you can swap which areas appear on the home page.

---

## Step 3: Check that the website was updated

1. In the repository, click the **"Actions"** tab (top of the page).
2. The top entry is your change. Wait for the yellow dot to become:
   - a **green tick ✅**: done. Open the website (refresh with `Ctrl+F5`, on Mac `Cmd+Shift+R`) and check:
     the home page card, the "Obszary doradztwa" menu, and the new page.
   - a **red cross ❌**: see *"Something went wrong"* below.

---

## Changing or removing an area later

- **Change the text or title:** open the file in `src/content/obszary/`, click the **pencil icon ✏️**
  (top right of the file), edit, then **"Commit changes"**.
- **Change the photo:** upload a new photo with **the same file name** into `public/images/obszary/`
  (Step 1). GitHub will replace the old one.
- **Remove an area:** open its `.md` file → click the **"…" menu** (top right) → **"Delete file"** →
  **"Commit changes"**. Then do the same for its photo in `public/images/obszary/`.

---

## Something went wrong?

**Don't panic: a mistake never breaks the live website.** If the update fails, the website simply
stays as it was before your change, and you can fix the file and try again.

| What you see | Likely cause | Fix |
|---|---|---|
| Red cross ❌ in the "Actions" tab | A mistake in the settings block: straight quotes `"` inside the title, a deleted `---` line, a missing `order:` line, or `order:` that isn't a number | Open the `.md` file, compare it with the template above, fix it, commit again |
| Click the red entry → `order: Required` | The `order:` line is missing | Add e.g. `order: 14` |
| Click the red entry → `order: Expected type "number"` | A comma (`4,5`) or quotes (`"14"`) in the number | Use a dot and a plain number: `order: 4.5` |
| Click the red entry → `YAML` / `Composer` error | Broken settings block (usually quotes) | Use Polish quotes „ ” inside the title |
| Card shows a plain light-blue circle | The photo is missing or its name doesn't match | Check that the file in `public/images/obszary/` has **exactly** the name written after `image:` (small letters, `.jpg`) |
| New area not visible, ✅ is green | Your browser shows an old copy | Refresh with `Ctrl+F5` (Mac: `Cmd+Shift+R`) or open the site in a private window |
| New area is in an unexpected place | `order` number | Change the number (see "Choosing the position") |
| Page address looks strange | File name has spaces, capitals or Polish letters | Rename the `.md` file: open it → pencil ✏️ → edit the name at the top → commit |

If you're stuck, send the person who maintains the website a link to the red ❌ entry in "Actions".
It contains the exact error message.
