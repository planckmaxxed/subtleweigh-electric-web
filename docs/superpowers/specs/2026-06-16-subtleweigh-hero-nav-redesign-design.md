# Subtleweigh — Hero & Nav Redesign

**Date:** 2026-06-16
**Source:** Screen recording from Atharva Rana Baig (designer), walking through Canva mockups of the homepage with Hindi voice-over. Transcribed and frame-analyzed.
**Status:** Design approved, pending spec review.

## Goal

Rebuild the homepage **hero and navigation** into a single scroll-driven experience: a cinematic entrance on load, a logo that shrinks and docks as you scroll, a "bookmark"-style menu, and a dark→light handoff as the user scrolls out of the hero. Everything below the hero stays exactly as already built.

## Constraints (hard rules)

1. **Preserve existing work.** Per Rishi's explicit instruction, everything already built below the hero stays as-is. No re-theming of existing sections, no content changes.
2. **No new dependencies.** Reuse the codebase's existing hand-rolled scroll-progress idiom (`'use client'` + single `scroll` listener computing a 0→1 progress via `getBoundingClientRect`, sticky stage, `revealAt`/`revealStyle` eased helpers — see `src/components/BuiltForMetal.tsx`). No Framer Motion.
3. **Single source of truth for the logo.** One logo element that transitions from large-centered to small-docked — not two separate logos.

## Current state (verified)

- `src/components/Hero.tsx` — static server component. Full-bleed `<Image>` + a centered brand band (logo + "SUBTLEWEIGH" wordmark) + an "Explore Our Work" button. No animation.
- `src/components/SiteNav.tsx` — static server component. Conventional full-width `sticky top-0` bar with left wordmark, centered links, right CTA.
- `src/app/page.tsx` — renders `<SiteNav />` then `<Hero />` (two stacked headers today), followed by the existing sections. Page wrapper is `bg-black text-zinc-100`.
- Established animation idiom lives in `BuiltForMetal.tsx` / `CapabilityProcess.tsx` etc.: section is `min-h-[~240vh]`, inner `sticky top-0 min-h-screen` stage, `revealAt(progress, start, end)` maps a sub-window of scroll progress to 0→1, `revealStyle(t)` returns eased `opacity` + `translateY`.

## The design

### A. Hero entrance (on load, time-based — not scroll)

Plays once on mount:

1. The full-bleed panel image **slides in from the right to its final position** (translateX from off-screen-right → 0).
2. The big **centered brand** (logo badge + "SUBTLEWEIGH" wordmark + subtitle) is **pre-positioned** in its final spot and **fades up in place** (opacity 0→1, no positional movement) — option **B** from brainstorming. "The text was already behind it… it won't come from the side."
3. The **logo badge travels with the image** during the slide, then settles at its centered resting position.
4. The **menu strip** (bookmark tab, top-right) fades/eases in at the end of the entrance. "When it first crawls, this menu bar will come."

Entrance is CSS transition / keyframe based, triggered by a mounted flag, with `prefers-reduced-motion` falling back to the settled state immediately.

**Entrance vs scroll precedence:** The entrance is short (~0.8–1.2s). It plays from the top of the page (scroll position 0). If the user scrolls before it finishes, scroll progress takes precedence — the scroll-driven transforms (Section B) read from `progress` and override the entrance end-state, so there is no fight: the entrance only "owns" the at-rest, progress≈0 frame. Implementation should ensure the load transform and the progress=0 transform are identical so the handoff is seamless.

### B. Hero scroll system (scroll-driven, 0→1 progress through a tall hero)

The hero becomes a **tall section** (`min-h-[~200vh]`, tune during build) wrapping a `sticky top-0 min-h-screen` stage, following the `BuiltForMetal` pattern. A single scroll listener computes `progress` (0→1) across the hero. Driven by progress:

1. **Logo shrink + dock.** As progress goes 0→~0.5, the centered brand **scales down and translates to the top-left**, becoming the compact nav logo. Interpolate scale, x, y from the centered "load" transform to the docked "nav" transform. "It will become smaller… when it will scroll down."
2. **Dark → light handoff.** Across ~0.3→1.0, the hero background and the brand/menu text colors cross-fade from dark (black bg, light text) to light (white bg, dark text). "The whole dark thing will become white… so that the whole website becomes white." Implemented by interpolating a background color and a foreground token, applied to the hero stage and the nav elements. This is **anchored to the hero only**; it hands off to the already-light first section below.
3. **Menu strip recolors** with the transition (dark surface on load → light surface after) so it stays readable against the changing background. It stays pinned top-right throughout.

### C. Navigation — "bookmark" tab

- **Layout:** logo **top-left**, horizontal menu strip **top-right** (resolves the "logo one side, menu the other" debate from the audio).
- **Shape:** a horizontal strip anchored flush to the right edge with **rounded left corners** — a clean "bookmark tab emerging from the right edge." Tasteful interpretation of "sticking out from the right side… bookmark type" (not clipped/broken, not a vertical tab, not a hanging ribbon).
- **Links:** reuse the existing `SiteNav` link set (Home, Weighing, Automation, Power, About, Careers, Contact).
- **Persistence/stickiness:** the docked logo + menu tab remain visible (sticky) as the user continues past the hero, acting as the site's persistent nav. Confirm exact sticky hand-off behavior during build (the nav should not double up with anything below).

## Component architecture

- **`Hero.tsx` → becomes a `'use client'` component** owning both the entrance (mount-triggered) and the scroll system (progress-driven). Houses the tall section + sticky stage, the brand (shrinking logo), and renders the nav.
- **`SiteNav.tsx` → folded into the hero's scroll-reactive nav.** The standalone top bar is removed from `page.tsx`; its link list is reused. The persistent nav is now the docked logo + bookmark menu produced by the hero system. (If a separate sticky nav element is cleaner than literally keeping the hero's nav pinned, extract a small `HeroNav` subcomponent — decide during build; keep files focused.)
- **`page.tsx` →** remove the standalone `<SiteNav />` render; keep `<Hero />` and everything below unchanged. The page wrapper stays `bg-black` (hero owns the visible dark→light); verify no flash between hero end and first section.
- **Helpers:** reuse the `revealAt` / `revealStyle` math; add small interpolation helpers (`lerp`, color-mix) as needed, colocated or in a tiny shared util.

## Decisions locked (from brainstorming)

| Topic | Decision |
|-------|----------|
| Transition scope | Hero-anchored handoff only; do not re-theme sections below |
| Text behavior | Fades in place, no positional movement (option B) |
| Logo on load | Settles center |
| Logo on scroll | Shrinks and docks top-left (single migrating logo) |
| Menu placement | Horizontal strip, top-right; logo top-left |
| Menu shape | Bookmark tab, flush to right edge, rounded left corners |
| Menu recolor | Recolors with the dark→light transition |
| Animation tech | Reuse existing scroll idiom; no new library |

## Out of scope

- Re-theming or restructuring any section below the hero (About, Capabilities, Clients, Careers, Contact, etc.).
- The dark sections lower down (About, Contact) — left as-is. If Rishi later confirms he wants the *whole* site light, that is a separate phase with its own spec.
- Other pages (`/weighing`, `/power`, `/about`).
- Content/copy changes.

## Verification

- Entrance plays once on load: image slides right→left, brand fades in place, logo settles center, menu appears.
- Scrolling the hero: logo shrinks + docks top-left smoothly; background and text cross-fade dark→light; menu tab recolors and stays top-right and readable throughout.
- Handoff: bottom of hero meets the existing first section with no color flash or layout jump.
- Everything below the hero is visually unchanged from before.
- `prefers-reduced-motion`: entrance and scroll effects degrade gracefully to a static, readable hero.
- Responsive: layout holds on mobile (the bookmark tab and docked logo must remain usable on small screens — define mobile behavior during build).
- No new runtime dependencies added; `npm run build` and lint pass.
