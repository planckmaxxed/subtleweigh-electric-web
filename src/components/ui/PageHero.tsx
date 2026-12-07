import Image from 'next/image';
import Link from 'next/link';

type Action = { label: string; href: string; primary?: boolean };

/**
 * The opening of an inner page: breadcrumb, h1, one sentence, up to two actions, and a product
 * render on the right. Renders sit straight on the sheet because they share its navy.
 */
export default function PageHero({
  crumbs,
  title,
  lede,
  actions = [],
  image,
}: {
  crumbs: { label: string; href?: string }[];
  title: React.ReactNode;
  lede: string;
  actions?: Action[];
  image?: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <span key={c.label} style={{ display: 'inline-flex', gap: 10 }}>
              {i > 0 && <span aria-hidden>/</span>}
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
            </span>
          ))}
        </nav>
        <div className={image ? 'split' : undefined}>
          <div>
            <h1>{title}</h1>
            <p className="lede">{lede}</p>
            {actions.length > 0 && (
              <div className="actions">
                {actions.map((a) => (
                  <Link key={a.label} href={a.href} className={a.primary ? 'btn btn--primary' : 'btn'}>
                    {a.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {image && (
            <figure className="render">
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 900px) 100vw, 640px" preload />
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
