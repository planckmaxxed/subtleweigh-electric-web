'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import HeroNav from '@/components/HeroNav';
import { clamp, ease, lerp, mixColor, revealAt } from '@/lib/heroMotion';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [entered, setEntered] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Respect reduced-motion. Use the matchMedia change-listener pattern (mirrors the
  // scroll effect below) so we sync to an external system rather than calling
  // setState directly in the effect body — avoids the set-state-in-effect lint rule.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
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
      // Hero is the FIRST section and its inner stage is sticky from the top of the
      // viewport. Progress must be 0 while the stage is pinned at the top
      // (rect.top ≈ 0) and reach 1 as the section scrolls fully past. The scrollable
      // travel is the section height minus one viewport.
      const total = Math.max(1, rect.height - vh);
      setProgress(clamp(-rect.top / total));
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
  const dock = ease(revealAt(progress, 0, 0.5)); // 0 at top, 1 once shrunk
  const theme = ease(revealAt(progress, 0.3, 1)); // 0 dark -> 1 light

  const bg = mixColor('#000000', '#ffffff', theme);
  const brandText = mixColor('#e5e5e5', '#171717', theme);
  const subText = mixColor('#888888', '#555555', theme);

  // Brand shrink + dock to top-left. Brand is centered via translate(-50%,-50%);
  // we add an extra translate toward the corner and a scale, scaled by `dock`.
  const scale = lerp(1, 0.34, dock);
  // Corner offsets are viewport-relative; computed at render from window when available.
  // These only affect dx/dy once dock > 0 (after the user scrolls, client-only). At
  // rest dock = 0 so dx = dy = 0 and these fallback values never reach the DOM — SSR-safe.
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

        {/* Dark scrim over the image: strong at load (theme 0) so the hero reads dark
            with light text and the panels sit "on black"; fades to clear as the page
            transitions to light, revealing the bright panel photo. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ backgroundColor: '#000000', opacity: (1 - theme) * 0.6 }}
        />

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
