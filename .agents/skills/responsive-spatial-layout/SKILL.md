---
name: responsive-spatial-layout
description: >-
  Use this skill when designing, building, or refactoring page layouts, grids,
  navigation bars, or responsive breakpoints across mobile, tablet, and desktop
  viewports. Enforces intentional spatial rhythm, fluid sizing, and zero
  horizontal overflow.
---

# Responsive & Spatial Layout

Build layouts around content hierarchy and proportional whitespace rather than uniform card grids.

## Spatial Composition Rules

1. **Asymmetry & Visual Hierarchy:** Vary container density and span proportions (`grid-cols-12`, asymmetric splits, or editorial bands) so primary content commands attention instead of wrapping everything in identical rounded cards.
2. **Fluid Spacing & Measure:**
   - Constrain reading columns to `max-w-prose` (`60ch–72ch`) for comfortable scanning.
   - Use an intentional spacing scale (`4px` / `8px` base steps) with larger outer section padding (`clamp(2rem, 5vw, 5rem)`) than inner element gaps (`0.75rem–1.5rem`).
3. **Mobile-First Breakpoint Discipline:**
   - Write base styles for narrow viewports (`320px–375px`) first, then layer `sm:`, `md:`, `lg:`, `xl:` enhancements only where layout geometry genuinely needs to change.
   - Prefer `minmax()` auto-fitting grids (`grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr))`) and `@container` queries over brittle fixed pixel widths.
4. **Navigation & Overflow Safety:**
   - Ensure interactive targets meet at least `44x44px` hit areas on touch viewports.
   - Never rely on `100vw` without `overflow-x: clip` or `w-full`, which causes horizontal scrollbars when vertical scrollbars appear.
   - Prevent fixed headers/navbars from overlapping anchored sections by applying `scroll-margin-top` (`scroll-mt-20`) on target sections.
5. **Respect Motion & Viewport Realities:**
   - Use `min-h-dvh` rather than `100vh` for full-height sections on mobile browsers.
   - Gate non-essential transitions behind `motion-safe:` / `prefers-reduced-motion: reduce`.

## Verification Checklist

- Confirm zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `375px`, `768px`, and `1280px`.
- Verify sticky/fixed navigation links scroll smoothly to section headings without clipping.
- Verify card heights, image aspect ratios (`aspect-*`, `object-cover`), and button alignments stay balanced when descriptions vary in length.
