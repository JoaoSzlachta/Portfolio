---
name: design-tokens-typography
description: >-
  Use this skill when establishing or auditing color palettes, CSS custom
  properties, Tailwind @theme tokens, font pairings, or type scales for a web
  interface. Ensures semantic color contrast and intentional typographic
  hierarchy.
---

# Design Tokens & Intentional Typography

Define semantic visual tokens before styling components so color and type reinforce hierarchy consistently without ad-hoc hex values or generic defaults.

## Semantic Color Token System

1. **Name Tokens by Role, Not Just Hue:**
   - Define surface, text, border, and accent roles (`--color-surface`, `--color-surface-elevated`, `--color-ink`, `--color-ink-muted`, `--color-accent`, `--color-accent-contrast`) inside CSS `:root` or Tailwind `@theme`.
   - Avoid scattering raw one-off hex codes inside JSX or utility classes.
2. **60 / 30 / 10 Proportion & Contrast:**
   - Anchor ~60% in primary canvas/surface neutral, ~30% in secondary structural bands, and ~10% in sharp interactive accents.
   - Verify WCAG AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large headings `>= 24px` and UI borders/icons).
   - Pair every accent fill with an explicit foreground contrast token so hover/active states never lose legibility.
3. **Avoid Generic AI Palette Clichés:**
   - Do not default to purple-blue SaaS gradients, washed-out gray-on-gray cards, or `#F4F1EA` + `#D97757` unless requested by the brand.

## Intentional Typography Rules

1. **Purposeful Pairing & Restraint:**
   - Limit to 1–2 distinct font families with clear roles (e.g., an expressive display serif/sans for headings paired with a clean, legible grotesque for body copy).
   - Avoid defaulting reflexively to `Inter`, `Roboto`, or `Arial` when the brand calls for distinct character.
2. **Fluid Type Scale & Rhythm:**
   - Use `clamp()` for display headings (e.g., `clamp(2.25rem, 4vw + 1rem, 4.5rem)`) so scale shifts smoothly across viewports without jarring jumps.
   - Pair tight display line-height (`1.05–1.2`) and slight negative letter-spacing (`-0.02em`) with relaxed body line-height (`1.55–1.7`).
3. **Micro-Typography & Legibility:**
   - Use `tabular-nums` (`font-variant-numeric: tabular-nums`) for years, dates, metrics, and counters.
   - Reserve uppercase + wide tracking (`tracking-wider`) strictly for genuine structural labels—never as decorative eyebrow filler above every heading.
   - Keep `font-weight` jumps meaningful (e.g., `400` body vs `600/700` emphasis) rather than relying on `900` everywhere.

## Verification Checklist

- Confirm all colors and font families resolve from centralized tokens (`src/index.css` `@theme` or CSS custom properties).
- Check contrast ratios for body text, visited/hover links, and button states against their actual rendered backgrounds.
- Confirm display and body fonts load cleanly with sensible system fallbacks.
