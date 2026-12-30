# Kancelaria Radcy Prawnego Tomasz Jopek

Static website rebuilt from an archived copy. Built with [Astro](https://astro.build). No database, no admin panel, no cookies.

- [Image guide](docs/images.md): which images are missing, what to call them and where to put them

## Run it locally

1. Install [Node.js](https://nodejs.org) **24 LTS** (22.23.4 is the minimum). Check with `node -v`.
2. In this folder, run:

   ```sh
   npm install
   npm run dev
   ```

3. Open <http://localhost:4321>. Changes appear as you save. Stop with `Ctrl+C`.

To check the final version exactly as it will be published:

```sh
npm run build
npm run preview
```

Opening the files in `dist/` by double-clicking does not work; use the commands above.

## Fill in the contact details

Edit `email`, `telefon` and `linkedin` at the top of `src/config.ts`. They update everywhere: header, footer, Kontakt, privacy policy and terms.

## Publish on GitHub Pages

1. Create an empty repository on GitHub. It must be public unless you have a paid plan.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Do this before the first push.
3. In this folder, run (with your own address):

   ```sh
   git init -b main
   git add .
   git commit -m "Nowa strona kancelarii"
   git remote add origin https://github.com/USER/REPOSITORY.git
   git push -u origin main
   ```

4. Watch the **Actions** tab. After a minute or two the site is at `https://USER.github.io/REPOSITORY/`.

Every later push to `main` publishes automatically. The repository name can be anything; the workflow sets the paths.

If the first run failed because Pages was not enabled yet, do step 2 and click **Re-run all jobs**.
If you upload through the browser instead of git, make sure the hidden `.github` folder is included, and leave out `node_modules` and `dist`.

**Own domain:** set it in **Settings → Pages → Custom domain**, then run the workflow again (**Actions → Publikacja na GitHub Pages → Run workflow**) so the paths are rebuilt for the new address.

## Where things are

| What | Where |
| --- | --- |
| Contact details | `src/config.ts` |
| Articles | `src/content/artykuly/` |
| Practice areas | `src/content/obszary/` |
| Privacy policy, terms | `src/content/dokumenty/` |
| Images | `src/images/` |
| Home, Kontakt, Specjalizacja | `src/pages/` |
| Colours, fonts, layout | `src/styles/global.css` |

### Add an article

Create `src/content/artykuly/my-article.md`. The file name becomes the address.

```md
---
tytul: "Tytuł artykułu"
data: 2027-01-15
kategoria: aktualnosci
---

Treść artykułu…
```

`kategoria` is `aktualnosci` or `publikacje`. The cover image goes to `src/images/aktualnosci/my-article.jpg`.

### Security overrides

The `overrides` block in `package.json` forces patched versions of packages used by `svgo`, a build tool that comes with Astro. Keep it for now. Once `svgo` itself uses the patched versions, you can delete the block, run `npm install` and confirm that `npm audit` still reports 0.
