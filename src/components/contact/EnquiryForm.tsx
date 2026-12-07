'use client';

import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '@/lib/site';

const AREAS = ['Complete project', 'Power', 'Weighing', 'Automation'] as const;
type Area = (typeof AREAS)[number];

const HINTS: Record<Area, string> = {
  Power: 'Useful starting points: single-line diagram, load schedule, motor list, voltage and fault level.',
  Weighing: 'Useful starting points: material, bulk density, feed-rate range, temperature and installation space.',
  Automation: 'Useful starting points: process description, I/O list, PLC/DCS platform, sequences and communication interfaces.',
  'Complete project': 'Useful starting points: process overview, scope boundaries, existing equipment, project location and target schedule.',
};

type Values = { area: Area; name: string; organisation: string; email: string; phone: string; location: string; requirements: string };
type Required = 'name' | 'email' | 'requirements';
type Errors = Partial<Record<Required, string>>;

function isArea(value: string | undefined): value is Area {
  return AREAS.includes(value as Area);
}

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = 'Enter your name.';
  if (!v.email.trim()) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Enter a complete email address, such as name@company.com.';
  if (!v.requirements.trim()) errors.requirements = 'Describe the process, equipment or requirement.';
  return errors;
}

function buildBrief(v: Values, documents: string[]): string {
  const docs = documents.length > 0 ? '\n' + documents.map((d) => `- ${d}`).join('\n') : ' None listed';
  return [
    'PROJECT ENQUIRY: SUBTLEWEIGH ELECTRIC',
    '',
    `Area: ${v.area}`,
    `Name: ${v.name.trim()}`,
    `Organisation: ${v.organisation.trim() || 'Not provided'}`,
    `Email: ${v.email.trim()}`,
    `Phone: ${v.phone.trim() || 'Not provided'}`,
    `Location: ${v.location.trim() || 'To be confirmed'}`,
    '',
    'Requirements',
    v.requirements.trim(),
    '',
    `Documents to attach separately:${docs}`,
    '',
  ].join('\n');
}

/**
 * The enquiry title block. Nothing here makes a network request: submitting builds a plain-text
 * brief the visitor reviews, downloads, or opens as a draft in their own mail application.
 */
export default function EnquiryForm({ initialArea }: { initialArea?: string }) {
  const [values, setValues] = useState<Values>({
    area: isArea(initialArea) ? initialArea : 'Complete project',
    name: '',
    organisation: '',
    email: '',
    phone: '',
    location: '',
    requirements: '',
  });
  const [documents, setDocuments] = useState<string[]>([]);
  const [docDraft, setDocDraft] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [brief, setBrief] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const formRef = useRef<HTMLFormElement>(null);
  const reviewRef = useRef<HTMLHeadingElement>(null);
  const reviewed = useRef(false);

  useEffect(() => {
    if (brief !== null) {
      reviewed.current = true;
      reviewRef.current?.focus();
    } else if (reviewed.current) {
      formRef.current?.querySelector<HTMLElement>('#enq-requirements')?.focus();
    }
  }, [brief]);

  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const addDocument = () => {
    const name = docDraft.trim();
    if (!name) return;
    setDocuments((d) => [...d, name]);
    setDocDraft('');
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (['name', 'email', 'requirements'] as const).find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#enq-${first}`)?.focus();
      return;
    }
    const pending = docDraft.trim();
    const allDocs = pending ? [...documents, pending] : documents;
    if (pending) {
      setDocuments(allDocs);
      setDocDraft('');
    }
    setStatus('');
    setBrief(buildBrief(values, allDocs));
  };

  const download = () => {
    if (brief === null) return;
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'subtleweigh-project-brief.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Download prepared. Nothing has been sent.');
  };

  if (brief !== null) {
    const organisation = values.organisation.trim();
    const subject = `${values.area} project enquiry${organisation ? `: ${organisation}` : ''}`;
    const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
    return (
      <section className="brief" aria-labelledby="brief-title">
        <div>
          <h3 id="brief-title" ref={reviewRef} tabIndex={-1}>
            Your brief is ready to review.
          </h3>
          <p className="muted" style={{ marginTop: 8, fontSize: 16 }}>
            Nothing has been sent. Download it, or open an email draft and attach your documents before sending.
          </p>
        </div>
        <pre className="num">{brief}</pre>
        <div>
          <div className="actions">
            <a href={mailto} className="btn btn--primary">
              Open email draft
            </a>
            <button type="button" className="btn" onClick={download}>
              Download brief
            </button>
            <button type="button" className="btn" onClick={() => setBrief(null)}>
              Edit
            </button>
          </div>
          <p className="field-hint" style={{ marginTop: 14 }}>
            If your browser has no email application configured, download the brief and email it to {CONTACT.email}.
          </p>
          <p className="field-hint" role="status" aria-live="polite">
            {status}
          </p>
        </div>
      </section>
    );
  }

  const error = (key: Required) =>
    errors[key] ? (
      <span className="field-error" id={`enq-${key}-error`}>
        {errors[key]}
      </span>
    ) : null;

  const invalid = (key: Required) => ({
    'aria-invalid': errors[key] ? (true as const) : undefined,
    'aria-describedby': errors[key] ? `enq-${key}-error` : undefined,
    'aria-required': true as const,
  });

  return (
    <form ref={formRef} className="titleblock" onSubmit={onSubmit} noValidate aria-label="Project enquiry">
      <div className="field span-2">
        <label htmlFor="enq-area">Enquiry area</label>
        <select id="enq-area" name="area" value={values.area} onChange={set('area')} aria-describedby="enq-area-hint">
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
        <span className="field-hint" id="enq-area-hint">
          {HINTS[values.area]}
        </span>
      </div>

      <div className="field">
        <label htmlFor="enq-name">Your name *</label>
        <input id="enq-name" name="name" autoComplete="name" value={values.name} onChange={set('name')} {...invalid('name')} />
        {error('name')}
      </div>
      <div className="field">
        <label htmlFor="enq-organisation">Organisation</label>
        <input id="enq-organisation" name="organisation" autoComplete="organization" value={values.organisation} onChange={set('organisation')} />
      </div>

      <div className="field">
        <label htmlFor="enq-email">Email *</label>
        <input id="enq-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} {...invalid('email')} />
        {error('email')}
      </div>
      <div className="field">
        <label htmlFor="enq-phone">Phone</label>
        <input id="enq-phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} />
      </div>

      <div className="field span-2">
        <label htmlFor="enq-location">Plant or project location</label>
        <input id="enq-location" name="location" value={values.location} onChange={set('location')} />
      </div>

      <div className="field span-2">
        <label htmlFor="enq-requirements">Process, equipment and requirements *</label>
        <textarea
          id="enq-requirements"
          name="requirements"
          placeholder="Describe the duty, existing systems, scope and target schedule."
          value={values.requirements}
          onChange={set('requirements')}
          {...invalid('requirements')}
        />
        {error('requirements')}
      </div>

      <div className="field span-2">
        <label htmlFor="enq-document">Drawings and documents to attach to your email</label>
        <div className="doc-add">
          <input
            id="enq-document"
            placeholder="For example: single-line diagram, motor list, I/O list"
            value={docDraft}
            onChange={(e) => setDocDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addDocument();
              }
            }}
            aria-describedby="enq-document-hint"
          />
          <button type="button" className="btn" onClick={addDocument}>
            Add to list
          </button>
        </div>
        {documents.length > 0 && (
          <ul className="doc-list" aria-label="Documents you will attach">
            {documents.map((doc, i) => (
              <li key={`${doc}-${i}`}>
                <span>{doc}</span>
                <button type="button" className="tlink" onClick={() => setDocuments((d) => d.filter((_, n) => n !== i))} aria-label={`Remove ${doc}`}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <span className="field-hint" id="enq-document-hint">
          File names or descriptions only. Attach the files yourself in your email application.
        </span>
      </div>

      <div className="titleblock__foot span-2">
        <button type="submit" className="btn btn--primary">
          Review enquiry brief
        </button>
        <p className="field-hint">Required fields are marked *. Reviewing creates a local draft; it does not send an enquiry.</p>
      </div>
    </form>
  );
}
