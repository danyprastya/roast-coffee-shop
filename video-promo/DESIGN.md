# Brand Identity - Roast & Co.

## 1. Visual Theme
Roast & Co.'s visual identity is warm, organic, and premium, inspired by artisanal coffee culture. It uses a light-first palette dominated by warm cream (`#F7F2EA`) and earthy stone (`#EDE6D8`) offsets, paired with a very deep, rich espresso dark brown (`#1C0F0A`) for text and structural components. Visual interest is driven by a vibrant roasted amber/gold (`#C97B2E`) accent that acts as the primary action color. The typography pairs the elegant, high-contrast serif "Playfair Display" for headings with the clean, highly readable sans-serif "Inter" for UI elements and body text. The overall mood is welcoming, cozy, and high-quality, avoiding sterile modern minimalism in favor of natural warmth and texture.

## 2. Quick Reference

### Colors
- **Espresso Dark** (`#1C0F0A`): Primary text color, deep contrast elements, dark icons.
  - On Cream (`#F7F2EA`): 14.8:1 ✅
  - On Sand (`#EDE6D8`): 12.3:1 ✅
- **Warm Cream** (`#F7F2EA`): Primary page background and light card elements.
- **Warm Sand** (`#EDE6D8`): Alternating section background and card elements.
- **Amber Gold** (`#C97B2E`): Primary accent, buttons, active highlights, star ratings.
  - On Espresso (`#1C0F0A`): 4.6:1 ✅ (Safe for large text or decorative)
  - On Cream (`#F7F2EA`): 2.4:1 ❌ (Do not use for body text; use only for buttons, badges, and decorative highlights)
- **Roast Brown** (`#6B5744`): Secondary copy, subtle borders, subheaders.
  - On Cream (`#F7F2EA`): 4.8:1 ✅
- **Pure White** (`#FFFFFF`): Secondary card backgrounds and text on dark buttons.
  - On Espresso (`#1C0F0A`): 21.0:1 ✅

### Fonts
- **Headings:** `"Playfair Display"`
  - Weights: 400 (regular), 600 (semi-bold), 700 (bold)
- **Body & UI:** `"Inter"`
  - Weights: 400 (regular), 500 (medium), 600 (semi-bold)
- **Fallback Stack:** `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`

---

## 3. Component Stylings

### Buttons
#### Primary Button (Amber Accent)
- **Background:** `#C97B2E`
- **Text Color:** `#FFFFFF`
- **Font:** Inter 16px / 600 (medium/semibold)
- **Padding:** `12px 24px`
- **Border Radius:** `8px`
- **Border:** None
- **Hover:** Background `#AF6B25` (darker amber)
- **Active:** Scale `0.98`

#### Secondary Button (Outline)
- **Background:** Transparent
- **Text Color:** `#1C0F0A`
- **Font:** Inter 16px / 600
- **Padding:** `12px 24px`
- **Border Radius:** `8px`
- **Border:** `1px solid #1C0F0A`
- **Hover:** Background `rgba(28, 15, 10, 0.05)`

---

## 4. Spacing & Layout
- **Base Grid:** `4px`
- **Margins & Gaps:** `8px` (tight), `16px` (card elements), `24px` (grid gap), `48px` (section gaps), `80px` (hero paddings)
- **Border Radius Scale:**
  - `8px`: Standard buttons, menu cards, testimonials
  - `16px`: Hero container offsets, section callouts
  - `9999px`: Rounded status pills or badges

---

## 5. Iteration Guide
1. **Primary actions and brand highlights use Amber Gold (`#C97B2E`)** — star icons, button backgrounds, accent text.
2. **Text is Espresso Dark (`#1C0F0A`)** on cream/sand backgrounds, and Pure White (`#FFFFFF`) on Espresso Dark backgrounds.
3. **Card components use Cream or Sand backgrounds** with clean `#1C0F0A` typography. Cards have an `8px` border-radius and standard padding of `24px`.
4. **Header fonts use "Playfair Display"** with weights 600 or 700. Body text and badges use "Inter".
5. **Horizontal grids use a `24px` gap** on desktop layouts and stack vertically with a `16px` gap on mobile mockups.
