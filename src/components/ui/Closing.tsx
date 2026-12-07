import Link from 'next/link';

/** The one closing action of a page. */
export default function Closing({ title, text, action }: { title: React.ReactNode; text?: string; action: { label: string; href: string } }) {
  return (
    <section className="closing">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <Link href={action.href} className="btn btn--primary">
          {action.label}
        </Link>
      </div>
    </section>
  );
}
