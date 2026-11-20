# St Anne's Australia: Website Design Draft (no code)

Single-page, scroll-driven site. Fresh, trustworthy, "sparkling clean" feel.

## 1. Brand and colour theme (sampled from logo.pdf)

| Role | Colour | Hex |
|---|---|---|
| Primary: Royal Blue (logo text and triangle) | deep blue | `#0828B8` |
| Primary dark (footer, dark sections) | navy | `#06155E` |
| Accent: Fresh Green (triangle) | green | `#48A820` |
| Accent: Sunny Yellow (triangle) | yellow | `#F8E828` |
| Soft tint (backgrounds) | ice blue | `#EAF1FF` |
| Soft tint | mint | `#E8F6DF` |
| Base | white | `#FFFFFF` |

Usage: white and ice-blue backgrounds dominate; blue for headings, nav and primary buttons; yellow for the "Book Us" call-to-action (highest contrast); green for ticks, success states and highlights.

**Typography:** headings in a friendly serif or rounded display face (echoing the logo's serif wordmark, e.g. *Playfair Display*); body in a clean sans (*Poppins* or *Inter*).

**Shape language:** the logo's triangle becomes a motif: angled section dividers, triangle bullet icons, floating triangle shapes in the hero.

## 2. Page structure (top to bottom)

1. **Sticky navbar:** logo left; links: Home, About, Services, Founder, Reviews, Contact; yellow "Book Us" button right. Turns solid white with a shadow on scroll; collapses to a hamburger on mobile.
2. **Hero:** full-screen blue gradient with floating bubbles and sparkles. Headline: "Spotless Spaces. Every Time." Subtext about residential and commercial cleaning across Australia. Two buttons: *Book Us* (yellow) and *Our Services* (outline). A gliding squeegee-wipe reveals the headline. Trust chips: "Fully Insured · Eco-Friendly · Satisfaction Guaranteed".
3. **About Us:** two columns. Left: a photo collage with a blue/green triangle frame. Right: the story, mission and values. Animated counters below (Happy Clients, Jobs Completed, Years Experience, 5★ Reviews).
4. **Services:** nine cards in a 3×3 grid (details below).
5. **How It Works:** 3 steps (Request a quote → We clean → You enjoy), connected by an animated line. This is a small extra that boosts conversions.
6. **Founder:** a portrait with a blue/yellow triangle backdrop, name and title, a short personal story, a pull-quote and a signature, plus social/contact links.
7. **Reviews:** a testimonial carousel on auto-play with star ratings and client names. A Google-style rating badge sits beside it.
8. **Book Us:** a bold blue band with a booking form: name, phone, email, suburb, service (dropdown of the 9 services), preferred date, message. The yellow "Request Booking" button shows a confetti/sparkle burst on submit.
9. **Contact Us:** a split layout. Left: phone, email, service area, hours, with icon cards. Right: a map placeholder. A WhatsApp/call floating button stays on screen.
10. **Footer:** navy; logo, quick links, social icons, copyright, back-to-top arrow.

## 3. Services section (9 cards)

Each card has an icon, title and a one-line description; hover flips or lifts the card and reveals a "Book this service" link.

| # | Service | Icon idea | Card colour accent |
|---|---|---|---|
| 1 | High Pressure Washing | water jet | blue |
| 2 | Soft Washing | gentle spray | green |
| 3 | Carpet Cleaning | carpet and steam | yellow |
| 4 | Strip and Seal | floor with shine | blue |
| 5 | Upholstery Cleaning | sofa | green |
| 6 | Exit and Entry Clean | house with key | yellow |
| 7 | Car Park Cleaning | parking sign | blue |
| 8 | Window Cleaning | window with sparkle | green |
| 9 | Floor Deep Cleaning | floor with scrubber | yellow |

## 4. Animation plan

- **Hero:** drifting bubbles (parallax), sparkle twinkles, headline text reveal, floating triangles that rotate slowly.
- **Scroll reveals:** every section fades and slides in; cards stagger in one after another.
- **Section dividers:** angled or wave edges that morph as you scroll.
- **Counters:** numbers count up when they come into view.
- **Service cards:** 3D tilt and glow on hover, with the icon animating (spray droplets, sparkle, spinning brush).
- **Before and after slider:** in the Services or About section, drag a handle to reveal a dirty to clean surface (the signature "wow" element).
- **How It Works:** the connecting line draws itself; the step icons pop in.
- **Reviews:** a smooth carousel with animated stars filling in.
- **Buttons:** a shine sweep on the yellow CTA and a subtle pulse to draw the eye.
- **Navbar:** a scroll progress bar in green/yellow under the nav; the active link highlights per section.
- **Form:** floating labels, a green tick on valid fields, a success burst.
- **Respect "reduce motion"** settings for accessibility; keep animations light so the page stays fast.

## 5. Imagery

- Logo from the PDF (converted to SVG/PNG, with a white version for the dark footer).
- Photos: the team at work, before and after shots, the founder portrait. Placeholders are used until you provide real ones; stock photos can be used for now.
- Icons: a consistent line-icon set in blue with yellow/green accents.

## 6. Responsive and quality goals

Mobile-first (most customers will find you on their phone), a click-to-call button, fast loading, readable contrast (yellow is used on blue/navy, never on white text), and basic SEO (title, description, local business details).

## 7. Info needed from you

1. Business details: phone, email, service areas, opening hours, ABN if you want it shown.
2. Founder: name, photo, short bio.
3. Real reviews (or approval to use placeholder ones for now).
4. Photos, especially before and after shots.
5. Where booking requests should go (email, WhatsApp or a booking tool).
6. Any tagline you prefer.

## 8. Next step

Once you approve or tweak this draft, I'll build it as a single `index.html` with CSS and JS, using no frameworks, so it's easy to host anywhere.
