# Commonwork website

A five-page marketing site for Commonwork (recycled construction materials, Singapore), built from the Figma design with **React + Vite**.

Pages: Home, Buyers, Sellers, Trust & compliance, Government & landfill mining.

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install        # once, installs dependencies
npm run dev        # starts the site at http://localhost:5173
```

Other commands:

```bash
npm run build      # creates the production site in dist/
npm run preview    # serves dist/ locally to check the build
```

## Before you publish: three things to do

1. **Set your inbox.** Open `src/config.js` and change `CONTACT_EMAIL`. The site has no server, so the inquiry forms open the visitor's email app with the details pre-filled and send to this address. It is set to a placeholder (`hello@example.com`) until you change it.
2. **Add the hero illustration.** The homepage fern artwork is an image file I could not download from Figma, so the hero shows an empty green panel until you add it:
   - In Figma, select the layer **Hero artwork · Botanical field study** (inside *01 · Homepage* > *Hero*).
   - In the right panel, under *Export*, choose **SVG** and click Export.
   - Save the file as `public/assets/hero-fern.svg`. No code change is needed.
3. **Check the claims.** The design copy says "certified" and refers to NEA standards. Make sure the wording matches the approvals you actually hold when you go live.

## Publish on GitHub Pages

1. Create a new repository on GitHub (for example `commonwork-site`). Leave it empty.
2. In this folder, run:

   ```bash
   git init
   git add .
   git commit -m "Commonwork website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/commonwork-site.git
   git push -u origin main
   ```

3. On GitHub, open the repository's **Settings > Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. After a minute or two the address appears under **Settings > Pages**, usually `https://<your-username>.github.io/commonwork-site/`.

Page links look like `/#/buyers`. That is intentional: it lets the site work on GitHub Pages without extra server settings.

### Using your own domain

Add your domain under **Settings > Pages > Custom domain** and follow GitHub's DNS instructions. No code change is needed.

## Project layout

```
src/
  config.js            contact email, nav links, per-page titles and top-bar button
  styles.css           colours, fonts and all styling (design tokens at the top)
  App.jsx              routes
  components/          Layout (nav + footer), ui (cards, tables, sections), InquiryForm
  pages/               Home, Buyers, Sellers, Trust, Government: the page copy lives here
public/
  assets/hero-fern.svg you add this (see above)
```

To change wording, edit the matching file in `src/pages/`. To change colours or fonts, edit the variables at the top of `src/styles.css`. Fonts (Fraunces and Inter) load from Google Fonts.
