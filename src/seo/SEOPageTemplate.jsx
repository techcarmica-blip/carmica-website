import { useState } from 'react';
import SEOHead from '../components/ui/SEOHead';
import { whatsappUrl, telHref, PHONE_DISPLAY } from '../constants/site';

/**
 * SEOPageTemplate — reusable template for all Carmica SEO pages.
 *
 * pageData shape:
 * {
 *   meta: { title, description, canonical },
 *   hero: { eyebrow, h1, intro },
 *   sections: [
 *     { type: 'body', heading, paragraphs: [] },
 *     { type: 'table', heading, headers: [], rows: [[]] },
 *     { type: 'list', heading, items: [] },
 *     { type: 'steps', heading, steps: [{ number, title, body }] },
 *     { type: 'faq', heading, items: [{ q, a }] },
 *   ],
 *   cta: { heading, whatsappMessage }
 * }
 */
export default function SEOPageTemplate({ pageData }) {
  const { meta, hero, sections = [], cta } = pageData;

  return (
    <>
      <SEOHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        schema={meta.schema ?? null}
      />

      <main className="min-h-screen bg-[#0A0A0A] text-[#F5F0E8]">
        {/* Hero */}
        <section className="section-wrapper section-padding pt-20 md:pt-28">
          <div className="max-w-4xl mx-auto">
            {hero.eyebrow && (
              <p className="text-[#C9A84C] text-sm font-mono uppercase tracking-widest mb-4">
                {hero.eyebrow}
              </p>
            )}
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              {hero.h1}
            </h1>
            {hero.intro && (
              <p className="text-lg text-[#8A8A8A] leading-relaxed max-w-3xl">
                {hero.intro}
              </p>
            )}
          </div>
        </section>

        {/* Sections */}
        <div className="section-wrapper">
          <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-14 pb-16">
            {sections.map((section, idx) => (
              <SectionRenderer key={idx} section={section} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <section className="section-wrapper section-padding bg-[#111111] border-t border-[#C9A84C]/20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {cta?.heading || 'Book Your Appointment in Pune'}
            </h2>
            <p className="text-[#8A8A8A] mb-8 max-w-xl mx-auto">
              WhatsApp us a photo of your car and we'll recommend the right service. No pressure, no
              obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappUrl(cta?.whatsappMessage)}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold rounded-lg transition-colors"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
              <a
                href={telHref()}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C9A84C] hover:bg-[#d4bb6b] text-black font-semibold rounded-lg transition-colors"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                {PHONE_DISPLAY}
              </a>
            </div>
            <p className="text-sm text-[#8A8A8A] mt-6">
              Kharadi · Viman Nagar · Kalyani Nagar · Hadapsar · Koregaon Park and all east Pune areas
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Section renderers                                                    */
/* ------------------------------------------------------------------ */

function SectionRenderer({ section }) {
  switch (section.type) {
    case 'body':
      return <BodySection section={section} />;
    case 'table':
      return <TableSection section={section} />;
    case 'list':
      return <ListSection section={section} />;
    case 'steps':
      return <StepsSection section={section} />;
    case 'faq':
      return <FaqSection section={section} />;
    default:
      return null;
  }
}

function SectionHeading({ heading }) {
  if (!heading) return null;
  return (
    <h2 className="text-2xl md:text-3xl font-display font-bold text-[#F5F0E8] mb-5">
      {heading}
    </h2>
  );
}

function BodySection({ section }) {
  return (
    <div>
      <SectionHeading heading={section.heading} />
      <div className="space-y-4">
        {section.paragraphs.map((para, i) => (
          <p key={i} className="text-[#8A8A8A] leading-relaxed">
            {para}
          </p>
        ))}
      </div>
    </div>
  );
}

function TableSection({ section }) {
  return (
    <div>
      <SectionHeading heading={section.heading} />
      <div className="overflow-x-auto rounded-lg border border-[#C9A84C]/20">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#1a1a1a] border-b border-[#C9A84C]/20">
              {section.headers.map((h, i) => (
                <th
                  key={i}
                  className="px-4 py-3 text-left font-semibold text-[#C9A84C] font-mono uppercase tracking-wide text-xs whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, ri) => (
              <tr
                key={ri}
                className="border-b border-[#1a1a1a] odd:bg-[#0d0d0d] even:bg-[#111111] hover:bg-[#1a1a1a] transition-colors"
              >
                {row.map((cell, ci) => (
                  <td key={ci} className="px-4 py-3 text-[#8A8A8A] align-top">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ListSection({ section }) {
  return (
    <div>
      <SectionHeading heading={section.heading} />
      <ul className="space-y-3">
        {section.items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-[#8A8A8A] leading-relaxed">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepsSection({ section }) {
  return (
    <div>
      <SectionHeading heading={section.heading} />
      <ol className="space-y-5">
        {section.steps.map((step, i) => (
          <li key={i} className="flex gap-5">
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/40 flex items-center justify-center">
              <span className="text-[#C9A84C] font-mono font-bold text-sm">
                {step.number || i + 1}
              </span>
            </div>
            <div>
              {step.title && (
                <p className="font-semibold text-[#F5F0E8] mb-1">{step.title}</p>
              )}
              <p className="text-[#8A8A8A] leading-relaxed">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FaqSection({ section }) {
  const [open, setOpen] = useState(null);

  return (
    <div>
      <SectionHeading heading={section.heading || 'Frequently Asked Questions'} />
      <div className="space-y-3">
        {section.items.map((item, i) => (
          <div
            key={i}
            className="border border-[#C9A84C]/20 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#1a1a1a] transition-colors"
              aria-expanded={open === i}
            >
              <span className="font-semibold text-[#F5F0E8] leading-snug">{item.q}</span>
              <span className="flex-shrink-0 text-[#C9A84C] text-xl font-light">
                {open === i ? '−' : '+'}
              </span>
            </button>
            {open === i && (
              <div className="px-5 pb-5 pt-1 text-[#8A8A8A] leading-relaxed border-t border-[#C9A84C]/10">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
