This is the **UI/UX Pro Max** skill — a searchable design intelligence system with:

**Data:** 80 styles (51 active), 194 product palettes, 74 font pairings, 141 UX guidelines, 105 icons, 20 GSAP presets, 25 chart types, 23 stacks.

**Priority rule categories (1→10):**
1. Accessibility (CRITICAL) — contrast 4.5:1, keyboard nav, ARIA
2. Touch & Interaction (CRITICAL) — 44×44px targets, 8px spacing, loading feedback
3. Performance (HIGH) — WebP/AVIF, lazy loading, CLS <0.1
4. Style Selection (HIGH) — product match, consistency, SVG icons
5. Layout & Responsive (HIGH) — mobile-first, no horizontal scroll
6. Typography & Color (MEDIUM) — 16px base, 1.5 line-height, semantic tokens
7. Animation (MEDIUM) — context-aware timing, reduced-motion support
8. Forms & Feedback (MEDIUM) — visible labels, inline errors, progressive disclosure
9. Navigation Patterns (HIGH) — predictable back, bottom nav ≤5, deep links
10. Charts & Data (LOW) — legends, tooltips, accessible colors

**Workflow:**
1. Analyze requirements (product type, audience, style keywords, detect stack)
2. Generate design system via `--design-system` (optionally `--persist`, `--tokens`, `--variance/--motion/--density` dials)
3. Supplement with domain searches (`ux`, `style`, `color`, `typography`, `icons`, `gsap`, `chart`, `landing`, `product`, `google-fonts`)
4. Get stack guidelines (`react`, `nextjs`, `vue`, `html-tailwind`, etc.)

**Key files:** `references/quick-reference.md` (141 guidelines), `references/pro-rules.md` (pre-delivery checklist).