import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-black">
      <Image
        src="/hero/drive-weighing.png"
        alt="Subtleweigh Electric — drive cum weighing controller panel lineup"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_15%]"
      />

      {/* Brand header band overlaid at the top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
        <div>
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-6 pt-8 pb-8 sm:gap-4 sm:pt-12 sm:pb-10 lg:pt-16 lg:pb-12">
            <div className="relative -mt-2 h-20 w-20 shrink-0 sm:-mt-3 sm:h-28 sm:w-28 lg:-mt-5 lg:h-40 lg:w-40">
              <Image
                src="/brand/logo.svg"
                alt="Subtleweigh Electric logo"
                fill
                priority
                sizes="160px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="inline-block">
                <div className="text-3xl font-light leading-none tracking-[0.04em] text-zinc-500 sm:text-5xl lg:text-[4.2rem]">
                  SUBTLEWEIGH
                </div>
                <div className="mt-1 text-[0.95rem] font-light tracking-[0.18em] text-zinc-900 sm:text-lg sm:tracking-[0.2em] lg:text-[1.78rem] lg:tracking-[0.205em]">
                  ELECTRIC (INDIA) PVT. LTD.
                </div>
                <div className="mt-0.5 text-right text-xs font-normal tracking-normal text-zinc-900 sm:text-sm lg:text-lg">
                  The Power Of Integration
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 z-10 -translate-x-1/2">
        <a
          href="#about"
          className="group relative inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition focus:outline-none"
        >
          <span className="absolute inset-0 border border-white/40 bg-black/50 backdrop-blur-md transition group-hover:border-white group-hover:bg-black/75" />
          <span className="relative">Explore Our Work</span>
          <span className="relative transition-transform group-hover:translate-y-0.5">↓</span>
        </a>
      </div>
    </section>
  );
}
