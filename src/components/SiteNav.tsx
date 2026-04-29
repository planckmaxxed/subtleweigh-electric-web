const links = [
  { label: 'About', href: '#about' },
  { label: 'Weighing', href: '#weighing' },
  { label: 'Automation', href: '#automation' },
  { label: 'Power', href: '#power' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Industries', href: '#industries' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
];

export default function SiteNav() {
  return (
    <nav className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="text-sm font-bold tracking-wide text-white">
          SUBTLEWEIGH
        </a>
        <ul className="hidden gap-6 text-sm text-zinc-300 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-md border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-white/15"
        >
          Get in Touch
        </a>
      </div>
    </nav>
  );
}
