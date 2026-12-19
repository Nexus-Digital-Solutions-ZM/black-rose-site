# Blackrose Events Limited: Website

Marketing website for **Blackrose Events Limited**, an events company offering event planning, event equipment hire, and consultancy.

*Bringing your dreams to reality. You dream, we create.*

| | |
|---|---|
| **Version** | 1.0.0 (see [CHANGELOG](CHANGELOG.md)) |
| **Type** | Static website: HTML5, CSS3, vanilla JavaScript |
| **Build step** | None. No dependencies, no package manager |
| **Hosting** | GitHub Pages (or any static host) |
| **Repository** | `Nexus-Digital-Solutions-ZM/black-rose-site` |

---

## Contents

1. [Overview](#1-overview)
2. [Project structure](#2-project-structure)
3. [Running locally](#3-running-locally)
4. [Deployment](#4-deployment)
5. [Maintaining content](#5-maintaining-content)
6. [Design system](#6-design-system)
7. [Behaviour and features](#7-behaviour-and-features)
8. [Accessibility, performance and SEO](#8-accessibility-performance-and-seo)
9. [Browser support](#9-browser-support)
10. [Pre-launch checklist](#10-pre-launch-checklist)
11. [Known limitations and roadmap](#11-known-limitations-and-roadmap)
12. [Ownership](#12-ownership)

---

## 1. Overview

The site presents the company's three services and converts visitors into enquiries.

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Brand introduction, services overview, hire teaser, reasons to choose Blackrose |
| Event organising & planning | `planning.html` | Planning service |
| Event hire | `hire.html` | Filterable catalogue across six categories |
| Consultancy | `consultancy.html` | Event consultancy and business plans |
| About us | `about.html` | Company story, promise, differentiators |
| Get in touch | `contact.html` | Enquiry form, phone, email, WhatsApp |
| Not found | `404.html` | Branded error page (used automatically by GitHub Pages) |

**Content policy.** All business copy comes from the *Blackrose Events Limited Company Profile*. The slogan "You dream, we create" and all visual identity come from the *Blackrose Events Brand Guidelines (Edition 2026)*. Do not add claims, prices, locations or testimonials that are not supplied and approved by the client.

## 2. Project structure

```
black-rose-site/
├── index.html            Home
├── planning.html         Event organising & planning
├── hire.html             Event hire (filterable)
├── consultancy.html      Consultancy & business plans
├── about.html            About us
├── contact.html          Contact / enquiry form
├── 404.html              Not-found page
├── robots.txt            Crawler rules
├── css/
│   └── styles.css        All styles (single stylesheet)
├── js/
│   └── main.js           All behaviour (single script)
├── img/
│   ├── rose.webp         Logo rose emblem (transparent)
│   ├── pattern.webp      Rose-repeat pattern tile
│   ├── favicon.png       Browser icon
│   └── apple-touch-icon.png  Phone home-screen icon
├── README.md
└── CHANGELOG.md
```

**Shared markup.** The header, mobile menu, footer and inline SVG logo definitions are repeated in each HTML file (there is no templating). **A change to navigation, footer or contact details must be made in all seven HTML files.**

## 3. Running locally

No installation is required.

```bash
git clone https://github.com/Nexus-Digital-Solutions-ZM/black-rose-site.git
cd black-rose-site
python3 -m http.server 8080
```

Open `http://localhost:8080`. Opening `index.html` directly from the file system also works. An internet connection is needed to load the web fonts; the site falls back to Georgia and system sans-serif without one.

## 4. Deployment

### GitHub Pages

1. Open the repository on GitHub: **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Select branch `main`, folder `/ (root)`, then **Save**.
4. The site is published at `https://nexus-digital-solutions-zm.github.io/black-rose-site/` within a few minutes of each push to `main`.

Pages requires a public repository, or a GitHub plan that supports Pages on private repositories.

### Custom domain

1. Add the domain under **Settings → Pages → Custom domain**.
2. Create the DNS records GitHub specifies (A records for an apex domain, or a CNAME for `www`).
3. Enable **Enforce HTTPS** once the certificate is issued.
4. Complete the post-domain tasks in [section 11](#11-known-limitations-and-roadmap).

### Other hosts

Upload the repository contents to any static host (Netlify, Cloudflare Pages, cPanel). No server configuration is needed.

### Release workflow

```bash
git add .
git commit -m "Describe the change"
git push
```

Update `CHANGELOG.md` and the version in this file for each release.

## 5. Maintaining content

| Task | Where |
|---|---|
| Change phone, email or WhatsApp number | Search all `.html` files and `js/main.js` for `260974881480` and `josiastembo00@gmail.com`; update every match. The WhatsApp link format is `https://wa.me/<number without +>?text=<encoded message>` |
| Edit page copy | The relevant `.html` file. Keep to approved profile wording |
| Add or change a hire item | `hire.html`: edit the `<ul>` inside the matching `.chip[data-cat="…"]`. To add a category, add a `<button data-k="…">` in `#tabs` and a matching `.chip` with the same `data-cat`; mirror the new category in the footer and the home-page quick links |
| Update the scrolling ticker | The `.mq` block in `index.html` (the list appears four times to loop seamlessly; keep all four copies identical) |
| Edit menu items | The `<nav id="nav">` block in every page; update `aria-current="page"` to mark the active page |
| Replace the logo rose | Overwrite `img/rose.webp` (keep transparency; about 240 px wide) |
| Brand colours and fonts | CSS variables at the top of `css/styles.css` (see section 6) |

## 6. Design system

Derived from the Brand Guidelines. Suggested colour balance: black 58%, gold 18%, light gold 7%, rose red 5%, white 12%.

| Token | Value | Use |
|---|---|---|
| `--black` | `#0A0A0A` | Primary background |
| `--gold` | `#C9A227` | Accents, buttons, rules |
| `--gold2` (light gold) | `#E8C75A` | Headings accents, slogan, wordmark |
| `--rose` (rose red) | `#4A060C` | Highlights only (glows, card tints) |
| `--white` | `#FFFFFF` | Body text, white panels |

| Role | Typeface |
|---|---|
| Headings, slogan | Cormorant Garamond (400, 500, 600, italic) |
| Wordmark, body, interface | Montserrat (400, 500, 600), wide tracking on capitals |

Fonts load from Google Fonts with `font-display: swap`.

**Layout.** Mobile first. Fluid type via `clamp()`. Content width capped at 1160 px. The main breakpoint is **900 px**: below it the hamburger menu is used; at and above it the horizontal menu is shown.

**Shape language.** Buttons and filter tabs are pill-shaped; cards and panels use large rounded corners; white sections are inset rounded panels on black.

**Logo usage.** Gold on black is the primary version. Do not recolour, stretch or place on busy backgrounds.

## 7. Behaviour and features

- **Navigation.** Sticky header with scroll-progress line. On mobile a hamburger opens a full-width menu sheet; it closes on link tap, outside tap, `Esc`, or when the screen is widened. State is exposed through `aria-expanded`.
- **Hire catalogue.** Category tabs filter items client-side. Deep links work: `hire.html#tents`, `#fun-play`, `#sound-decor`, `#crowd-safety`, `#seating-tables`, `#treats-food`. Without JavaScript, all items are shown.
- **Services ticker.** A continuously scrolling strip of the full hire range on the home page. It pauses on mouse hover (desktop only).
- **Floating WhatsApp button.** Appears after the visitor scrolls past the hero (home) or page banner (other pages). Opens a chat with a prefilled enquiry message.
- **Back-to-top button** appears on the same trigger.
- **Enquiry form.** Opens the visitor's email app with a prefilled message addressed to the company. There is no server-side processing (see section 11).
- **Motion.** Entrance, scroll-reveal, shimmer and sparkle effects. These are disabled for visitors who request reduced motion, with one deliberate exception: the services ticker keeps moving, at a slower speed.
- **No-JavaScript fallback.** The menu displays as a plain list of links; content remains readable.

## 8. Accessibility, performance and SEO

**Accessibility**
- Semantic landmarks, one `h1` per page and an unbroken heading order.
- Skip-to-content link; visible gold focus ring on all interactive elements.
- Text contrast: gold on black 8.2:1, light gold on black 12:1, body text on black 10.5:1, body text on white 6.9:1 (all exceed WCAG AA).
- No text below 12 px; interactive targets at least 44 px (footer links 36 px).
- Form fields have labels, `name`, `autocomplete` and input types.
- Forced-colours (high-contrast) fallback for gradient text.

**Performance**
- No frameworks or build tooling; about 50 KB zipped in total.
- Images are WebP/PNG and under 10 KB each. The logo image is preloaded.
- Fonts are preconnected; layout reserves space for the logo to avoid shifts.

**SEO**
- Unique `title` and `description` per page; Open Graph and Twitter card tags; `Organization` structured data (name, slogan, phone, email); `robots.txt`; branded 404.

## 9. Browser support

Latest two versions of Chrome, Edge, Firefox, Safari (iOS and macOS) and Samsung Internet. Newer CSS features (`text-wrap`, `:user-invalid`, `backdrop-filter`, `dvh` units) are progressive enhancements and degrade gracefully.

## 10. Pre-launch checklist

- [ ] Send a test message to the WhatsApp number to confirm it is active on WhatsApp.
- [ ] Submit the contact form and confirm the email arrives at the company address.
- [ ] Review every page at 320 px, 768 px, 1280 px and 1920 px widths.
- [ ] Test the mobile menu, hire filters and WhatsApp button on a real phone.
- [ ] Confirm all copy with the client.
- [ ] Enable HTTPS on the final domain.

## 11. Known limitations and roadmap

**Limitations**
- The enquiry form depends on the visitor having an email app configured. A hosted form service would capture enquiries reliably.
- The WhatsApp number is taken from the profile's phone number and has not been verified as a WhatsApp account.
- No photography, client testimonials or portfolio yet; none were supplied.
- No analytics or cookie banner (none needed while nothing is tracked).

**Roadmap**
- [ ] Replace the mailto form with a form-handling service (for example Formspree or Netlify Forms).
- [ ] Add a photo gallery and testimonials when the client provides them.
- [ ] Once the domain is live: `sitemap.xml`, `canonical` links, a share image (`og:image`), and Search Console registration.
- [ ] Add a physical address and business hours if the client approves publishing them.

## 12. Ownership

Website content and brand assets are the property of Blackrose Events Limited. Site developed for the client by Nexus Digital Solutions ZM. No open-source licence is granted; all rights reserved unless agreed otherwise in writing.

**Client contact:** josiastembo00@gmail.com · +260974881480
