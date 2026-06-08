# Storyboard - Roast & Co. Promo Video

**Message:** Get a premium, responsive, starter-pack-ready coffee shop landing page like Roast & Co. by contacting me on Upwork.
**Arc:** Reveal -> Demonstration -> Call to Action
**Audience:** Potential clients seeking high-quality frontend web development and premium UI design on Upwork.
**Brand voice:** Warm, organic, premium, artisanal, and professional.
**Why this matters now:** Portfolio showcase to demonstrate design quality, mobile responsiveness, and starter-pack template availability.

**Format:** 1920×1080 (16:9 Landscape)
**Audio:** None (No audio required)
**Style basis:** DESIGN.md (cream backgrounds, dark espresso text, amber gold accents)

---

## Required Capabilities Discovery
- **Shader Transitions:** `cross-warp`, `ripple`, `thermal` (or generic CSS crossfades)
- **VFX Blocks:** `vfx-iphone-device` (MacBook and iPhone 3D models with HTML-in-Canvas screens)

---

## Asset Audit

### Contact sheet: `video-promo/capture/assets/contact-sheet.jpg`
5 most visually distinctive assets:
1. `a-beautifully-crafted-latte-with-intrica.jpg`: Intricate latte art cup on a saucer, representing high quality.
2. `interior-of-roast-co-coffee-shop-with-wa.jpg`: Warm, cozy shop interior showing wooden decor.
3. `cardamom-morning-bun.jpg`: Freshly baked morning bun, highlighting the menu options.
4. `cold-brew-flight.jpg`: Glasses of cold brew on a flight board, representing specialty selections.
5. `single-origin-pour-over.jpg`: Artisanal pour-over coffee setup, reinforcing premium quality.

### SVGs Contact sheets: `video-promo/capture/assets/svgs/contact-sheet-1.jpg` and `contact-sheet-2.jpg`
3 most visually distinctive SVGs:
1. `svgs/lucide-sparkles.svg`: Sparkling stars, representing premium design quality.
2. `svgs/lucide-star.svg`: Star rating icon, used for customer reviews.
3. `svgs/lucide-laptop.svg`: Laptop/screen icon, used to highlight responsiveness.

---

## Beats

### BEAT 1 — THE PREMIUM OPENER (0:00–0:04) · Duration: 4.0s
**Concept:** Set the cozy, artisanal mood of Roast & Co. with high-impact typography and beautiful coffee imagery.
**Visual:** Medium shot. A warm cream background (`#F7F2EA`) with a large circular mask in the center. The circular mask reveals the hero image (`a-beautifully-crafted-latte-with-intrica.jpg`).
**Animation Sequence:**
- 0.0s: The background color washes in.
- 0.2s: The main title "Every Cup Tells a Story" slides up smoothly using a high-contrast serif font (Playfair Display) from `y: 40` to `y: 0` (duration: 0.8s, ease: "power3.out").
- 0.4s: The circular hero image mask scales up from `0.5` to `1.0` with a slight bounce (duration: 1.0s, ease: "back.out(1.5)").
- 1.2s: The subheader "Roast & Co. Coffee Shop" fades in with letter spacing expansion (duration: 0.8s, ease: "power2.out").
- 2.0s: Continuous camera dolly-in on the entire composition (scale: `1.0` -> `1.05`, duration: 2.0s).
**Composition:**
- Main Header: Playfair Display, 72px, color `#1C0F0A`, centered.
- Hero Image: `a-beautifully-crafted-latte-with-intrica.jpg` masked inside a 400px circle.
- Subtitle: Inter, 20px, color `#6B5744`, letter-spacing: `0.1em`, uppercase.
**Text Animations:**
- Main headline: `fade-slide-up`
- Subheader: `fade-in-letter-spacing`

### BEAT 2 — COMPLETE FEATURE TOUR (0:04–0:09) · Duration: 5.0s
**Concept:** Walk the viewer through the primary sections of the landing page: Hero, About, Menu, and Testimonials in a clean desktop showcase.
**Visual:** Wide shot. A simulated desktop browser viewport fills 85% of the frame. It displays a perfectly composed HTML preview of the Roast & Co. website (Hero banner with text, coffee menu grid, and testmonial quotes). The page scrolls down dynamically.
**Animation Sequence:**
- 4.0s: CSS crossfade from Beat 1. The desktop browser frame slides up into position (duration: 0.8s, ease: "power3.out").
- 4.8s: The website page inside the browser begins a smooth scroll down, showing the About section, then the Menu grid with pictures (`cold-brew-flight.jpg` and `cardamom-morning-bun.jpg`), and finally the Testimonials section (duration: 3.5s, ease: "power1.inOut").
- 8.3s: Camera orbits slightly (rotationY: `0` -> `-0.05`, duration: 0.7s).
**Composition:**
- Composed Desktop viewport: solid `#FFFFFF` with soft shadow.
- Header: Logo "Roast & Co." + Nav links.
- Section 1: About card with text + `interior-of-roast-co-coffee-shop-with-wa.jpg`.
- Section 2: Menu cards (Matcha, Bun, Flight) with prices and Amber Gold (`#C97B2E`) star ratings.
**Text Animations:**
- Section titles: `fade-slide-up`

### BEAT 3 — MOBILE RESPONSIVENESS SHOWCASE (0:09–0:14) · Duration: 5.0s
**Concept:** Prove that the template is fully responsive by dynamically transitioning the desktop view into a mobile phone mock.
**Visual:** Over-the-shoulder / Medium shot. The desktop browser frame morphs and shrinks into a modern mobile viewport (iPhone frame) in the center of the screen, showing the mobile layout of the website.
**Animation Sequence:**
- 9.0s: Transition starts. The desktop browser frame scales down and fades out, while a sleek mobile mockup scales up to fill 70% of the viewport (duration: 0.8s, ease: "expo.out").
- 9.8s: The mobile screen scrolls down rapidly but smoothly, displaying the mobile-stacked menu items, the contact address, and the mobile responsive nav drawer icon (lucide-menu) (duration: 3.0s, ease: "power2.inOut").
- 12.8s: The phone rotates slightly in 3D (rotationY: `0` -> `0.15`, duration: 1.2s).
**Composition:**
- Mobile Frame: dark espresso (`#1C0F0A`) device wrapper with rounded corners, speaker notch, and side buttons.
- Screen Content: Mobile responsive layout (single column menu grid, large tap-friendly buttons, centered footer details).
**Text Animations:**
- Sub-labels: `fade-slide-up`

### BEAT 4 — STARTER PACK & UPWORK CTA (0:14–0:20) · Duration: 6.0s
**Concept:** Announce the starter pack availability and call the viewer to action by providing Upwork contact info.
**Visual:** Close-up. An elegant presentation card showing "Starter Pack - Roast & Co." transitions into a premium Upwork profile card with an active "Hire Me" button.
**Animation Sequence:**
- 14.0s: Shader transition (cross-warp dissolve) into Beat 4.
- 14.2s: "Starter Pack Template" badge enters from the top (duration: 0.6s, ease: "back.out(1.5)").
- 14.8s: Main card flips in 3D to reveal: "Want a website like this? Let's build it." (duration: 1.0s, ease: "power4.out").
- 16.0s: The Upwork Green (`#14A800`) "Hire Me on Upwork" primary button pulses (scale: `1.0` -> `1.05` -> `1.0`, duration: 0.6s).
- 16.5s: Contact details (email and Upwork callout) fade up under the button.
- 18.0s: Entire scene drifts slowly (camera dolly-out, scale: `1.05` -> `1.0`, duration: 2.0s).
- 20.0s: Fade to black.
**Composition:**
- Badge: Inter, 14px, amber gold background, white text.
- Center Card: Cream background, espresso text, large Playfair Display header.
- CTA Button: Upwork Green (`#14A800`), white bold text, `8px` border-radius.
- Footer Text: Inter, 16px, `#6B5744` text.
**Text Animations:**
- Badge text: `fade-slide-up`
- Card text: `zoom-in`
- CTA details: `fade-in-letter-spacing`

---

## Brand Accents Pass

| Asset                                    | Type  | Where (beat #) | Role                                                    |
| ---------------------------------------- | ----- | -------------- | ------------------------------------------------------- |
| a-beautifully-crafted-latte-with-intrica | JPG   | Beat 1         | Hero opener image in the circular mask                  |
| interior-of-roast-co-coffee-shop-with-wa | JPG   | Beat 2         | Background illustration for the About card              |
| cold-brew-flight.jpg                     | JPG   | Beat 2         | Menu card image for Cold Brew                           |
| cardamom-morning-bun.jpg                 | JPG   | Beat 2 + 3     | Menu card image for Morning Bun                         |
| svgs/lucide-laptop.svg                   | SVG   | Beat 3         | Mini badge indicating responsiveness                    |
| svgs/lucide-sparkles.svg                 | SVG   | Beat 4         | Glowing background particles behind the final CTA card  |

---

## Production Architecture

```
video-promo/
├── index.html                    root — Orchestration & global transitions
├── DESIGN.md                     brand reference (from Step 1)
├── SCRIPT.md                     narration text (empty / no audio)
├── STORYBOARD.md                 THIS FILE — creative north star
├── hyperframes.json              project configuration
└── compositions/
    ├── beat-1.html               The Premium Opener
    ├── beat-2.html               Complete Feature Tour
    ├── beat-3.html               Mobile Responsiveness Showcase
    └── beat-4.html               Starter Pack & Upwork CTA
```
