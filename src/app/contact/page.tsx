import PageHero from '@/components/ui/PageHero';
import EnquiryForm from '@/components/contact/EnquiryForm';
import { CONTACT } from '@/lib/site';
import './contact.css';

export const metadata = { title: 'Contact' };

export default async function Contact({ searchParams }: { searchParams: Promise<{ area?: string | string[] }> }) {
  const { area } = await searchParams;

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        title="Bring us the engineering question."
        lede="Choose the discipline and prepare a clear brief. You review it here and send it from your own mail application; nothing is submitted to a server."
      />

      <section id="prepare" className="section">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <h2>Start with what you know.</h2>
              <p className="lede" style={{ marginTop: 20 }}>
                A process description, a drawing or a material specification helps establish the right scope.
              </p>
              <dl className="facts" style={{ marginTop: 28 }}>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${CONTACT.email}`} className="tlink">
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={CONTACT.phoneHref} className="tlink num">
                      {CONTACT.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>
                    <span style={{ display: 'block' }}>{CONTACT.company}</span>
                    {CONTACT.address.map((line) => (
                      <span key={line} style={{ display: 'block' }}>
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="cell" style={{ marginTop: 32 }}>
                <h3>Drawings and documents</h3>
                <p>List the files you intend to share. After opening your email draft, attach them there. This page does not upload or store documents.</p>
              </div>
              <p className="caption" style={{ marginTop: 16 }}>
                Your entries stay in this page until you download the brief or open your email application. Refreshing clears the form.
              </p>
            </div>
            <EnquiryForm initialArea={typeof area === 'string' ? area : undefined} />
          </div>
        </div>
      </section>
    </>
  );
}
