# Subtleweigh Hero & Nav Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the homepage hero + nav into one scroll-driven experience — cinematic right→left entrance, a logo that shrinks and docks top-left, a "bookmark" menu tab top-right, and a dark→light handoff as the user scrolls out of the hero — without touching anything below the hero.

**Architecture:** `Hero.tsx` becomes a `'use client'` component that owns both a one-time mount entrance (CSS transitions on opacity + image slide) and a scroll-progress system (tall section + `sticky top-0` stage, following the existing `BuiltForMetal.tsx` idiom). A new `HeroNav` subcomponent renders the docked logo + bookmark menu, recoloring with the dark→light transition. The standalone `SiteNav` is removed from `page.tsx`. Brand position/scale/color is driven by scroll progress; entrance only fades elements in and slides the image, so the two systems never fight.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4. No new dependencies (hard constraint). No test runner exists — verification is typecheck + `next build` + manual browser observation.

---

## Verification model (read first)

There is no unit-test framework and we must not add one. Each task's verification gate is:

1. **Typecheck/lint:** `npm run lint` (Next.js ESLint, includes TS) — must pass with no new errors.
2. **Build:** `npm run build` — must succeed.
3. **Manual observation:** `npm run dev`, open `http://localhost:3000`, and confirm the explicit checklist in that task.

Commit after each task once its gate passes. Keep the dev server running across tasks in a second terminal.

## File structure

- **Create** `src/lib/heroMotion.ts` — pure helpers: `clamp`, `lerp`, `ease`, `revealAt`, `mixColor`. One responsibility: math for the hero. No React.
- **Create** `src/components/HeroNav.tsx` — `'use client'`. Renders docked logo (left) + bookmark menu tab (right). Pure presentational; receives a `t` (0→1 theme/dock progress) prop and derived styles. One responsibility: the persistent nav.
- **Rewrite** `src/components/Hero.tsx` — `'use client'`. Owns the tall section, sticky stage, scroll progress, mount entrance, brand (shrinking logo), and renders `HeroNav`. One responsibility: the hero experience.
- **Modify** `src/app/page.tsx` — remove `import SiteNav` and `<SiteNav />`; keep everything else.
- **Delete** `src/components/SiteNav.tsx` — fully replaced. (Confirm no other importer first.)

Design constants (tunable during build, but start here):
- Hero section height: `200vh`.
- Dock/shrink completes at progress `0.5`; color transition runs progress `0.30 → 1.0`.
- Docked logo target: top `14px`, left `18px`, scale `0.34`.
- Colors: dark bg `#000000`, dark text `#e5e5e5`; light bg `#ffffff`, light text `#171717`; red accent `#b91c1c`.

---

## Task 1: Hero motion utilities

**Files:**
- Create: `src/lib/heroMotion.ts`

- [ ] **Step 1: Create the utilities file**

Create `src/lib/heroMotion.ts` with the complete contents:

```ts
// Pure math helpers for the hero scroll system. No React, no DOM.

export const clamp = (n: number, min = 0, max = 1): number =>
  Math.max(min, Math.min(max, n));

export const lerp = (from: number, to: number, t: number): number =>
  from + (to - from) * t;

// ease-out cubic — matches the existing reveal feel in BuiltForMetal.tsx
export const ease = (t: number): number => 1 - Math.pow(1 - clamp(t), 3);

// Map a sub-window [start,end] of overall progress to a 0..1 ramp.
export const revealAt = (progress: number, start: number, end: number): number =>
  clamp((progress - start) / (end - start));

// Interpolate between two "#rrggbb" hex colors. Returns "rgb(r, g, b)".
export const mixColor = (fromHex: string, toHex: string, t: number): string => {
  const parse = (hex: string): [number, number, number] => {
    const h = hex.replace('#', '');
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  };
  const [r1, g1, b1] = parse(fromHex);
  const [r2, g2, b2] = parse(toHex);
  const k = clamp(t);
  const r = Math.round(lerp(r1, r2, k));
  const g = Math.round(lerp(g1, g2, k));
  const b = Math.round(lerp(b1, b2, k));
  return `rgb(${r}, ${g}, ${b})`;
};
```

- [ ] **Step 2: Typecheck**

Run: `npm run lint`
Expected: passes (no errors referencing `heroMotion.ts`). The file is unused so far; if the linter flags unused exports it will only warn — acceptable, they're consumed in Task 2+.

- [ ] **Step 3: Commit**

```bash
git add src/lib/heroMotion.ts
git commit -m "feat(hero): add scroll-motion math helpers"
```

---

## Task 2: HeroNav component (docked logo + bookmark menu)

**Files:**
- Create: `src/components/HeroNav.tsx`

This component is presentational. It takes `t` (0 = dark/load theme, 1 = light/docked theme) and renders the top-left logo and the top-right bookmark menu, recoloring via `mixColor`. The logo's shrink/dock transform is applied by the parent (Hero) on a wrapper, so HeroNav only handles the menu + the small docked-logo label styling.

- [ ] **Step 1: Create HeroNav**

Create `src/components/HeroNav.tsx`:

```tsx
'use client';

import { mixColor } from '@/lib/heroMotion';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Weighing', href: '/weighing' },
  { label: 'Automation', href: '/#automation' },
  { label: 'Power', href: '/power' },
  { label: 'About', href: '/#about' },
  { label: 'Careers', href: '/#careers' },
  { label: 'Contact', href: '/#contact' },
];

export default function HeroNav({ t }: { t: number }) {
  // t: 0 = dark (load), 1 = light (scrolled)
  const surface = mixColor('#141414', '#ffffff', t);
  const border = mixColor('#2a2a2a', '#dddddd', t);
  const text = mixColor('#cfcfcf', '#444444', t);

  return (
    <div
      className="fixed top-3 right-0 z-40 hidden md:block"
      style={{ pointerEvents: 'auto' }}
    >
      <nav
        className="flex items-center gap-5 rounded-l-xl border border-r-0 px-5 py-2 text-xs"
        style={{ background: surface, borderColor: border, color: text }}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="whitespace-nowrap uppercase tracking-wider transition-opacity hover:opacity-70"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npm run lint`
Expected: passes. `HeroNav` is not yet rendered anywhere; no runtime change.

- [ ] **Step 3: Commit**

```bash
git add src/components/HeroNav.tsx
git commit -m "feat(hero): add HeroNav bookmark menu (recolors with theme)"
```

---

## Task 3: Rewrite Hero — entrance + scroll system

**Files:**
- Rewrite: `src/components/Hero.tsx`

This is the core task. The hero becomes a `200vh` section with a `sticky top-0` stage. A single scroll listener computes `progress` (0→1). On mount, an entrance plays (image slides in from the right; brand + menu fade in place). Scroll progress drives: brand scale + dock translate, background color, brand text color, and the `t` passed to `HeroNav`.

- [ ] **Step 1: Replace Hero.tsx entirely**

Replace the full contents of `src/components/Hero.tsx` with:

```tsx
'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import HeroNav from '@/components/HeroNav';
import { clamp, ease, lerp, mixColor } from '@/lib/heroMotion';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [entered, setEntered] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Respect reduced-motion: skip entrance + soften behavior.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
  }, []);

  // Mount entrance: flip `entered` on next frame so CSS transitions run.
  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Scroll progress across the tall section (same math as BuiltForMetal.tsx).
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrolled = vh - rect.top;
      const total = rect.height;
      setProgress(clamp(scrolled / total));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // --- derived scroll values ---
  const dock = ease(clamp(progress / 0.5)); // 0 at top, 1 once shrunk
  const theme = ease(clamp((progress - 0.3) / 0.7)); // 0 dark -> 1 light

  const bg = mixColor('#000000', '#ffffff', theme);
  const brandText = mixColor('#e5e5e5', '#171717', theme);
  const subText = mixColor('#888888', '#555555', theme);

  // Brand shrink + dock to top-left. Brand is centered via translate(-50%,-50%);
  // we add an extra translate toward the corner and a scale, scaled by `dock`.
  const scale = lerp(1, 0.34, dock);
  // Corner offsets are viewport-relative; computed at render from window when available.
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  // Move brand center from (50vw, 42vh) toward roughly (logo half + 18px, 30px).
  const dx = lerp(0, 150 - vw * 0.5, dock);
  const dy = lerp(0, 30 - vh * 0.42, dock);

  const brandTransform = `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${scale})`;

  // Entrance opacity/slide (one-time). When reduced, jump straight to settled.
  const showNow = entered || reduced;
  const imageSlide = showNow ? 'translateX(0)' : 'translateX(8%)';
  const fadeIn = showNow ? 1 : 0;

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ minHeight: '200vh', background: bg }}
    >
      <HeroNav t={theme} />

      {/* Sticky stage stays in view while we scroll through the section */}
      <div className="sticky top-0 h-screen min-h-[600px] w-full overflow-hidden">
        {/* Full-bleed panel image — slides in right->left on mount */}
        <div
          className="absolute inset-0"
          style={{
            transform: imageSlide,
            opacity: fadeIn,
            transition: reduced
              ? 'none'
              : 'transform 1000ms cubic-bezier(0.22,1,0.36,1), opacity 800ms ease',
          }}
        >
          <Image
            src="/hero/drive-weighing.png"
            alt="Subtleweigh Electric — drive cum weighing controller panel lineup"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_15%]"
          />
        </div>

        {/* Brand: pre-positioned center, fades in place; scroll shrinks + docks it */}
        <div
          className="pointer-events-none absolute left-1/2 top-[42%] z-30 origin-center text-center"
          style={{
            transform: brandTransform,
            opacity: fadeIn,
            transition: reduced ? 'none' : 'opacity 800ms ease 150ms',
          }}
        >
          <div className="relative mx-auto h-28 w-28 sm:h-36 sm:w-36 lg:h-44 lg:w-44">
            <Image
              src="/brand/logo.svg"
              alt="Subtleweigh Electric logo"
              fill
              priority
              sizes="180px"
              className="object-contain"
            />
          </div>
          <div
            className="mt-3 text-4xl font-light leading-none tracking-[0.06em] sm:text-6xl lg:text-7xl"
            style={{ color: brandText }}
          >
            SUBTLEWEIGH
          </div>
          <div
            className="mt-2 text-sm font-light tracking-[0.2em] sm:text-base lg:text-xl"
            style={{ color: subText }}
          >
            ELECTRIC (INDIA) PVT. LTD.
          </div>
        </div>

        {/* Scroll cue, fades out as we begin docking */}
        <div
          className="absolute bottom-12 left-1/2 z-30 -translate-x-1/2"
          style={{ opacity: (1 - dock) * fadeIn }}
        >
          <a
            href="#about"
            className="group relative inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white"
          >
            <span className="absolute inset-0 border border-white/40 bg-black/50 backdrop-blur-md transition group-hover:border-white group-hover:bg-black/75" />
            <span className="relative">Explore Our Work</span>
            <span className="relative transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck + build**

Run: `npm run lint && npm run build`
Expected: both succeed. If lint flags the `vw`/`vh` window access, it is guarded by `typeof window !== 'undefined'` — acceptable for client component.

- [ ] **Step 3: Manual observation**

Run `npm run dev`, open `http://localhost:3000`:
- On load: panel image slides in slightly from the right; logo + "SUBTLEWEIGH" fade in centered (no sideways slide); bookmark menu visible top-right.
- Scroll down slowly through the hero: the brand shrinks and moves toward the top-left; the background fades from black toward white; brand text darkens; the bookmark menu surface goes dark→light and stays readable; "Explore Our Work" fades out.
- The page still has `SiteNav` above it (duplicate, removed in Task 4) — ignore for now.

Note any rough edges (dock landing spot, timing) but do not block — these are tuned in Task 5.

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.tsx
git commit -m "feat(hero): scroll-driven entrance, shrinking logo, dark->light transition"
```

---

## Task 4: Remove standalone SiteNav from the page

**Files:**
- Modify: `src/app/page.tsx`
- Delete: `src/components/SiteNav.tsx`

- [ ] **Step 1: Confirm no other SiteNav importers**

Run: `grep -rn "SiteNav" src`
Expected: only `src/app/page.tsx` (import + `<SiteNav />`) and the file itself. If any other file imports it, stop and reassess.

- [ ] **Step 2: Edit page.tsx**

In `src/app/page.tsx`, remove the import line:

```tsx
import SiteNav from '@/components/SiteNav';
```

and remove the render line inside the returned JSX:

```tsx
      <SiteNav />
```

Leave `<Hero />` and everything else untouched.

- [ ] **Step 3: Delete the now-unused component**

```bash
git rm src/components/SiteNav.tsx
```

- [ ] **Step 4: Typecheck + build**

Run: `npm run lint && npm run build`
Expected: both succeed; no unresolved `SiteNav` references.

- [ ] **Step 5: Manual observation**

`npm run dev`, reload `http://localhost:3000`:
- The old full-width top bar is gone. Only the hero's bookmark menu (top-right) and docked logo remain as navigation.
- Scrolling past the hero into "Built For Metal": no duplicate nav, no leftover black bar.

- [ ] **Step 6: Commit**

```bash
git add src/app/page.tsx
git commit -m "refactor(hero): remove standalone SiteNav, hero owns navigation"
```

---

## Task 5: Handoff polish — no flash, dock landing, hero height

**Files:**
- Modify: `src/components/Hero.tsx`

Goal: the bottom of the hero must meet the existing first section (`BuiltForMetal`, `bg-zinc-50`) with no color jump, and the docked logo should land cleanly at the top-left. Tune the constants from Task 3.

- [ ] **Step 1: Ensure the hero ends light to match the section below**

In `Hero.tsx`, confirm `theme` reaches ~1 (white) by the time `progress` = 1, so the hero's final background is white and blends into `BuiltForMetal`'s `bg-zinc-50`. If there is a visible seam, change the light target in the section background from pure white to match: set the brand/bg light end to `#fafafa` by editing the `mixColor` light args used for `bg` only:

```tsx
const bg = mixColor('#000000', '#fafafa', theme);
```

- [ ] **Step 2: Tune dock landing**

Scroll-test the docked logo. If it does not land near top-left or overlaps the menu, adjust the corner constants in `Hero.tsx`:

```tsx
  const scale = lerp(1, 0.34, dock);
  const dx = lerp(0, 150 - vw * 0.5, dock);
  const dy = lerp(0, 30 - vh * 0.42, dock);
```

Increase the `150`/`30` offsets to push the logo further into the corner, or lower `0.34` to shrink it more. The docked logo center should sit roughly left `~70px`, top `~28px`, clear of the bookmark menu on the right.

- [ ] **Step 3: Tune hero height if the motion feels rushed/slow**

If the shrink+transition feels too fast or too long, change the section height in `Hero.tsx`:

```tsx
      style={{ minHeight: '200vh', background: bg }}
```

Try `180vh` (snappier) or `240vh` (more drawn out). Pick what reads best.

- [ ] **Step 4: Build + observe full scroll**

Run: `npm run build` then `npm run dev`.
- Load → scroll all the way through the hero → into Built For Metal. Confirm: smooth dark→light, clean dock, **no color flash** at the hero/section boundary, menu readable the whole way.

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.tsx
git commit -m "polish(hero): seamless dark->light handoff and dock landing"
```

---

## Task 6: Reduced-motion + mobile + final verification

**Files:**
- Modify: `src/components/Hero.tsx`, `src/components/HeroNav.tsx`

- [ ] **Step 1: Verify reduced-motion path**

In the OS, enable "reduce motion" (or in Chrome DevTools: Rendering → Emulate CSS `prefers-reduced-motion: reduce`). Reload.
Expected: no entrance slide/fade (`reduced` short-circuits `showNow`); hero is immediately readable; scrolling still recolors but without jarring motion. If the brand starts hidden, confirm `showNow = entered || reduced` keeps `fadeIn = 1`.

- [ ] **Step 2: Define mobile behavior for the bookmark menu**

`HeroNav` is `hidden md:block`, so on mobile the menu is currently absent. Add a minimal mobile affordance: a small fixed bookmark button top-right that links to the contact anchor (full mobile menu is out of scope). In `HeroNav.tsx`, add directly after the existing desktop `<div>`:

```tsx
      <a
        href="/#contact"
        className="fixed right-0 top-3 z-40 rounded-l-lg border border-r-0 px-3 py-2 text-xs uppercase tracking-wider md:hidden"
        style={{ background: surface, borderColor: border, color: text }}
      >
        Menu
      </a>
```

(Wrap both elements in a `<>...</>` fragment and return that, since there are now two top-level nodes.)

- [ ] **Step 3: Mobile observation**

DevTools device toolbar (e.g. iPhone 12). Reload `http://localhost:3000`:
- Brand fits within the viewport, no horizontal scroll.
- The "Menu" bookmark button is visible top-right and recolors with scroll.
- Shrink/dock still works (the docked logo should not collide with the Menu button — if it does, increase the dock `dx`/`dy` or reduce scale for small screens; acceptable to leave as-is if clear).

- [ ] **Step 4: Final full verification**

Run: `npm run lint && npm run build`
Expected: both pass clean.
Then `npm run dev` and walk the whole page top to bottom once: entrance → scroll transition → every section below the hero is **visually identical to before** (no re-theming leaked in).

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.tsx src/components/HeroNav.tsx
git commit -m "feat(hero): reduced-motion fallback and mobile bookmark menu"
```

---

## Self-review notes (coverage against spec)

- Entrance right→left + fade-in-place (option B): Task 3. ✓
- Logo settles center on load: Task 3 (brand centered at `dock=0`). ✓
- Logo shrinks + docks top-left on scroll: Task 3 + tuned Task 5. ✓
- Bookmark menu top-right, logo top-left, recolors with theme: Task 2 + Task 3. ✓
- Dark→light hero-anchored handoff, no re-theming below: Task 3 + Task 5 (and Task 4 removes the old nav). ✓
- Taller hero for room: Task 3 (`200vh`), tunable Task 5. ✓
- Entrance vs scroll precedence (no fight): Task 3 — entrance only controls opacity + image slide; position/scale/color are progress-driven, identical at `progress=0`. ✓
- prefers-reduced-motion: Task 6. ✓
- Responsive/mobile: Task 6. ✓
- No new deps / reuse idiom: whole plan (only `next/image`, React hooks, Tailwind). ✓
- SiteNav removed: Task 4. ✓
