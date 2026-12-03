# St Anne's Australia – Cleaning Website

Single-page marketing site built with **React + Vite + Tailwind CSS v4 + Framer Motion**.

Sections: Hero · Company Updates · About Us (before/after slider, counters) · Services (9) · How It Works · Founder · Reviews · Book Us · Contact · Footer.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs the static site to /dist
```

## Edit the content

All dummy text (phone, email, address, hours, services, reviews, stats, company updates) is in [`src/data.js`](src/data.js). The founder's name and bio are in `src/components/Founder.jsx`.

- Replace the map: edit the `iframe src` in `Contact.jsx` with a Google Maps embed link.
- Brand colours live in `src/index.css` under `@theme`.

## Deploy to Hostinger

1. Run `npm run build`.
2. In Hostinger **hPanel → Files → File Manager**, open `public_html` (or the domain's folder).
3. Upload **the contents of `dist/`** (index.html, logo files, and the `assets` folder). The build uses relative paths, so it works in the root or a subfolder.

## Booking form

The form currently opens the visitor's email app with the request pre-filled (no backend needed). For a real form submission on Hostinger, swap the `submit` handler in `src/components/Book.jsx` for [Formspree](https://formspree.io), EmailJS, or a small PHP mail script.

## Logo

`public/logo.png` / `public/logo.svg` were exported from the supplied `logo.pdf`.

## Photos

- `images/` holds your original, renamed photos (not used by the site directly).
- `public/images/` holds the web-sized `.webp` copies the site loads (about 1400px wide).
- `src/images.js` lists each photo with its alt text. To add a photo: save a web-sized copy in `public/images/`, add an entry in `src/images.js`, then use it in `src/components/Gallery.jsx` (grid), `src/data.js` (slideshow) or `src/components/Services.jsx` (service cards).
- Window Cleaning has no photo yet, so its card shows an icon panel. Add one in `Services.jsx` under `photos`.

## Careers form (expression of interest)

The Careers form collects full name, email and contact number and posts them to `public/careers.php`, which emails them to `info@stannesaustralia.com.au`.

- Upload `careers.php` next to `index.html` (it is copied into `dist/` by the build). It needs PHP hosting, which Hostinger provides.
- At the top of `careers.php`, `$from` should be a real mailbox on your domain, or the emails may land in spam.
- If `careers.php` is missing or fails (for example when running locally), the form falls back to opening the visitor's email app with the details filled in.
