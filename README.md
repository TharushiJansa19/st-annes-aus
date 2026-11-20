# St Anne's Australia – Cleaning Website

Single-page marketing site built with **React + Vite + Tailwind CSS v4 + Framer Motion**.

Sections: Hero · About Us (before/after slider, counters) · Services (9) · How It Works · Founder · Reviews · Book Us · Contact · Footer.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs the static site to /dist
```

## Edit the content

All dummy text (phone, email, address, hours, services, reviews, stats) is in [`src/data.js`](src/data.js). The founder's name and bio are in `src/components/Founder.jsx`.

- Replace the founder placeholder with a photo: put `founder.jpg` in `public/` and swap the placeholder `div` in `Founder.jsx` for `<img src="./founder.jpg" />`.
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
