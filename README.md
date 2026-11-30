# Bikash Karki - Portfolio

A story-driven, scroll-animated portfolio told like a game in chapters. Its "Golden Hour Cognac" palette pairs espresso and cognac from the photos with a bright cream-to-raspberry gradient.

**Live:** https://vikaskarki.github.io/Bikash-Web-Portfolio/

Plain HTML, CSS and JavaScript (ES modules), with **no build step**, so GitHub Pages serves the files exactly as they are. Animation comes from [GSAP](https://gsap.com/) + ScrollTrigger and [Lenis](https://lenis.darkroom.engineering/) smooth scrolling, loaded from CDNs in `index.html`.

---

## The page, top to bottom

| # | Section | What happens |
|---|---|---|
| 1 | **Preloader** | "LOADING BIKASH…": the BK monogram fills up as the photos load |
| 2 | **Hero** | A full-screen photo with the gradient name. On scroll it pins and shrinks into a giant **BK** window |
| 3 | **Tagline** | "TURNING / IDEAS INTO / IMPACT", with a gradient that slides through the letters |
| 4 | **Scene** | A full-screen photo that zooms out and darkens as a caption fades in |
| 5 | **Chapter 01 · The Engineer** | Big name, pink quote and story, plus a 3-photo collage with parallax |
| 6 | **Scene + Chapter 02 · The Marketer** | The same layout, mirrored |
| 7 | **Side Quests** | Project "trailer" cards, a flagship feature card and more projects |
| 8 | **City** | "Lalitpur, Nepal." over a sunset skyline with parallax layers |
| 9 | **Dossier** | Experience, Education and Toolkit banners |
| 10 | **Contact** | A postcard, "YOUR MOVE.", an email button and social tiles |

## Folder structure

```
portfolio/
├── index.html                    ← all page content, one commented block per section
├── assets/
│   ├── icons/favicon.svg
│   └── photos/                   ← web-sized photos (originals are not in the repo)
├── styles/base/                  ← site-wide styles, loaded first
│   ├── variables.css             ← fonts, fluid sizes, radii, motion
│   ├── theme.css                 ← every colour and gradient (swap this file to change the palette)
│   ├── reset.css                 ← browser reset, page background, Lenis helpers
│   ├── typography.css            ← .text-display, .text-gradient, .text-eyebrow
│   ├── buttons.css               ← .btn, .btn--peach, .btn--ghost
│   └── utilities.css             ← .visually-hidden, [data-reveal]
├── components/                   ← one folder per section: its CSS and JS side by side
│   ├── preloader/     preloader.css, preloader.js
│   ├── site-header/   site-header.css
│   ├── menu/          menu.css, menu.js
│   ├── hero/          hero.css, hero.js           ← photo, wordmark, BK mask reveal
│   ├── tagline/       tagline.css, tagline.js
│   ├── scene/         scene.css, scene.js         ← full-screen photo interludes
│   ├── chapter/       chapter.css, chapter.js     ← Engineer / Marketer + parallax collage
│   │                  chapter-cards.css           ← hobbies, campaign-workflow and tool-chip cards in the collage
│   ├── side-quests/   side-quests.css             ← projects
│   ├── city/          city.css, city.js           ← Lalitpur skyline
│   ├── dossier/       dossier.css                 ← experience, education, toolkit
│   ├── contact/       contact.css                 ← postcard + "Your move."
│   ├── social-links/  social-links.css
│   ├── footer/        footer.css
│   └── scroll-cue/    scroll-cue.css, scroll-cue.js ← thin glowing arrow, shown only while the visitor scrolls/touches/moves the mouse
└── scripts/
    ├── main.js                   ← entry point: starts everything in the right order
    ├── smooth-scroll.js          ← Lenis + ScrollTrigger wiring, scroll lock
    ├── reveal.js                 ← fade-up for any [data-reveal] element
    └── utils/
        ├── dom.js                ← $ and $$ selector helpers
        └── motion.js             ← gsap, ScrollTrigger, reduced-motion flag, isPhone()
```

## Where do I change…?

| I want to change… | Edit |
|---|---|
| Any text, link or project | `index.html`: every section has a comment banner naming its files |
| Colours or gradients | `styles/base/theme.css` (components only use its role names, like `--color-accent`) |
| Fonts or sizes | `styles/base/variables.css` |
| A photo | Add the original to `tools/photo-grade.py`'s `JOBS` list and re-run it (see "Photo editing" below), or change the `src` in `index.html` |
| The BK monogram | `index.html` → `<path id="bk-monogram">` (used by the logo, preloader and hero mask) |
| How fast the BK reveal plays | `components/hero/hero.js` → `end: '+=180%'` (bigger = slower) |
| Parallax speed of a collage photo | `data-speed` on a `.chapter__frame` (bigger = faster) |
| Add a project | Copy a `<li class="quest-card">` or `<li class="quest-list__item">` in `index.html` |
| Menu links | `index.html` → `<nav class="menu">` |
| Social media links | `index.html` → `<ul class="social-links">`: copy an `<li>` to add a network |

## Conventions

- **Class names use BEM**: `block__element--modifier`, for example `chapter__frame--tall` or `quest-card__play`. Each block's styles live in `components/<block>/`.
- **JavaScript hooks are data attributes**, not classes: `data-reveal` (fade up), `data-speed` (parallax), `data-depth` (skyline layers).
- **Sizes are fluid** using `clamp()` tokens from `variables.css`, so there is one layout from phone to desktop. Each CSS file keeps its phone tweaks in a `@media (max-width: 760px)` block at the bottom.
- **Reduced motion is respected**: with the OS setting on, pins, parallax and fades are skipped.
- **The site still works if a CDN fails**: if GSAP doesn't load, the preloader is removed and the content shows without animation.

## Photo editing

Every photo in `assets/photos/` is graded by the same script, so they share one look: a softer café colour cast, auto levels, brighter mid-tones, a gentle S-curve contrast, vibrance, clarity and sharpening. The script also strips EXIF/GPS metadata.

```bash
python -m pip install pillow numpy
```
```bash
python tools/photo-grade.py "C:/Users/HP/Desktop/Photos" assets/photos
```

To use a different photo, change the original's name in the `JOBS` list at the top of the script.

## Run locally

ES modules need a local server; opening the file directly won't work:

```bash
python -m http.server 5173
```

Then open http://localhost:5173.

---

The design is inspired by a fan-made GTA VI landing page. No Rockstar logos, artwork or fonts are used: the typefaces are Anton and Nunito (Google Fonts), and all photos are of Bikash.
