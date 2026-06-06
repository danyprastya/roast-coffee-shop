# Roast & Co. — Landing Page

A production-ready, single-page responsive landing page for **Roast & Co.**, a fictional specialty coffee shop in Austin, Texas.

Built with **Vite + React 18 + TypeScript + Tailwind CSS v4 + shadcn/ui + Framer Motion**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Production Build

```bash
npm run build
npm run preview
```

---

## How to Customize

### Change Brand Colors

All colors are defined as CSS custom properties in `src/styles/globals.css` under the `@theme` block:

```css
@theme {
  --color-espresso:     #1C0F0A;
  --color-roast:        #3D1F14;
  --color-amber:        #C97B2E;
  --color-amber-light:  #E8A84C;
  --color-cream:        #F7F2EA;
  --color-cream-dark:   #EDE6D8;
  /* ... */
}
```

Change these values and the entire site updates automatically.

### Swap Content

All copy, images, business info, and data live in a single file:

```
src/constants/content.ts
```

Replace the exported constants (`BUSINESS`, `HERO`, `ABOUT`, `MENU`, `WHY_US`, `TESTIMONIALS`, `VISIT_US`, `FOOTER`) with your own brand's content. The entire site updates — no component editing required.

### Add or Remove Sections

Each section is an isolated component in `src/components/sections/`. To remove a section, delete its import and usage from `src/App.tsx`. To add one, create a new component following the same pattern and add it to App.

### Change Fonts

Fonts are loaded via `@fontsource` packages (no CDN). To swap fonts:

1. Install new font packages: `npm install @fontsource/your-font`
2. Update imports in `src/styles/globals.css`
3. Update the `--font-display` and `--font-body` variables in the `@theme` block

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Vite](https://vitejs.dev) | Build tool & dev server |
| [React 18](https://react.dev) | UI framework |
| [TypeScript](https://typescriptlang.org) | Type safety (strict mode) |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first CSS |
| [shadcn/ui](https://ui.shadcn.com) | Pre-built accessible components |
| [Framer Motion](https://framer.com/motion) | Scroll & micro-animations |
| [Lucide React](https://lucide.dev) | Icons |
| [@fontsource](https://fontsource.org) | Self-hosted fonts |

## Project Structure

```
src/
├── components/
│   ├── ui/            # shadcn/ui components (Button, Card, Badge, etc.)
│   ├── layout/        # Navbar, Footer
│   └── sections/      # Hero, About, Menu, WhyUs, Testimonials, VisitUs
├── constants/
│   └── content.ts     # ALL copy & data — single source of truth
├── hooks/
│   └── useScrollAnimation.ts
├── lib/
│   └── utils.ts       # cn() utility
├── styles/
│   └── globals.css    # Tailwind directives + design tokens
├── types/
│   └── index.ts       # Shared TypeScript interfaces
├── App.tsx
└── main.tsx
```

## License

MIT
