import { useRef, useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  BUSINESS_NAME,
  ADDRESS_FULL,
  PHONE_DISPLAY,
  whatsappUrl,
  telHref,
  pixelTrack,
  gadsTrack,
} from '../../constants/site'

const MSG_PRIMARY = "Hi, I saw your ad about ceramic coating in Pune. I'd like to know more and book a free gloss check."

// ── Icons ─────────────────────────────────────────────────────────────────────

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.89 9.11 19.79 19.79 0 01.82 4.48 2 2 0 012.81 2.3h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.94a16 16 0 006.29 6.29l1.01-1.15a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  )
}

// ── CTA buttons ───────────────────────────────────────────────────────────────

function WaBtn({ message, label, className = '' }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary gap-2 ${className}`}
      onClick={() => { pixelTrack.lead(label); gadsTrack.whatsappClick() }}
    >
      <WhatsAppIcon />
      {label}
    </a>
  )
}

function CallBtn({ label = 'Call Us Now', className = '' }) {
  return (
    <a
      href={telHref()}
      className={`btn-secondary gap-2 ${className}`}
      onClick={() => pixelTrack.contact(label)}
    >
      <PhoneIcon />
      {label}
    </a>
  )
}

// ── Glossmeter visual ─────────────────────────────────────────────────────────

function GlossCard() {
  return (
    <div
      className="rounded-[4px] p-6 md:p-10 max-w-md mx-auto"
      style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.15)' }}
    >
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-text-muted mb-2">Before</p>
          <div className="flex items-baseline gap-1">
            <span className="font-mono leading-none" style={{ fontSize: 'clamp(52px,10vw,72px)', color: '#888' }}>67</span>
            <span className="font-mono text-lg" style={{ color: '#666' }}>GU</span>
          </div>
          <p className="font-mono text-[10px] text-text-muted mt-1">Unprotected</p>
        </div>

        <svg className="w-10 h-5 flex-shrink-0 mb-4" viewBox="0 0 40 20" fill="none" aria-hidden="true">
          <path d="M2 10L34 10M30 4L37 10L30 16" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div className="text-right">
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent-gold/70 mb-2">After</p>
          <div className="flex items-baseline gap-1 justify-end">
            <span className="font-mono text-accent-gold leading-none" style={{ fontSize: 'clamp(52px,10vw,72px)' }}>91</span>
            <span className="font-mono text-lg text-accent-gold/70">GU</span>
          </div>
          <p className="font-mono text-[10px] mt-1" style={{ color: '#4ade80' }}>Guaranteed</p>
        </div>
      </div>

      <div className="h-1.5 rounded-full overflow-hidden mb-5" style={{ background: '#1e1e1e' }}>
        <div
          className="h-full rounded-full"
          style={{ width: '91%', background: 'linear-gradient(to right, rgba(201,168,76,0.3), #C9A84C)' }}
        />
      </div>

      <div
        className="flex items-center justify-between px-4 py-2.5 rounded-[4px]"
        style={{ background: 'rgba(42,107,74,0.15)', border: '1px solid rgba(42,107,74,0.3)' }}
      >
        <span className="text-xs text-text-secondary">1-Year Gloss Guarantee</span>
        <span className="font-mono text-xs font-semibold" style={{ color: '#4ade80' }}>≥ 85 GU</span>
      </div>
    </div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    before: 64, after: 93,
    quote: 'Watched them measure 64 GU before coating. Picked it up at 93 GU. Six months in, still reading 87. Nothing else I\'ve tried has held this long.',
    name: 'Amit S.',
    car: 'Hyundai Creta',
    area: 'Koregaon Park',
  },
  {
    before: 68, after: 91,
    quote: 'My XUV700 was getting swirl marks from every wash. After the machine polish and coating, the paint looks like glass. The glossmeter reading proved the result was real.',
    name: 'Priya M.',
    car: 'Mahindra XUV700',
    area: 'Viman Nagar',
  },
  {
    before: 72, after: 95,
    quote: 'They picked up my car Tuesday morning, returned it Wednesday evening. The paint looked better than when I drove it out of the showroom.',
    name: 'Rohan K.',
    car: 'BMW 3 Series',
    area: 'Kharadi',
  },
]

const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Measured Before. Guaranteed After.',
    body: 'We use a calibrated glossmeter to record your paint score before we touch the car. After coating — you see the new number. Most studios skip this because they have nothing to prove.',
  },
  {
    number: '02',
    title: 'Machine Polish First. Always.',
    body: 'Ceramic coating bonds to paint, not to swirl marks and oxidation. We correct the surface first with a machine polisher — then coat. No shortcuts.',
  },
  {
    number: '03',
    title: '12-Month Gloss Guarantee.',
    body: 'If your gloss score drops below 85 GU at any point in the year — come back, we restore it free. We back the result with a commitment, not just a promise.',
  },
  {
    number: '04',
    title: 'Controlled Studio. Not a Parking Lot.',
    body: 'Ceramic coating needs controlled conditions to cure correctly. Every job is done inside our professional studio in New Kalyani Nagar — with proper lighting, temperature, and equipment.',
  },
]

const FAQS = [
  {
    q: 'What makes this different from a regular coating job?',
    a: 'Most places apply the coating and hand you the keys. We measure your paint score with a glossmeter before and after, correct the surface with a machine polisher first, and back the result with a 12-month guarantee. The number doesn\'t lie.',
  },
  {
    q: 'I already have a coating from another studio. Is it worth checking?',
    a: "Yes. Most coatings in Pune start degrading within months — Pune's dust, UV, monsoon acid rain, and wrong shampoos accelerate the loss. A free gloss check tells you exactly where your current coating stands. You'll know in 10 minutes.",
  },
  {
    q: 'How long does the coating session take?',
    a: 'A full day at the studio — typically drop-off in the morning, pickup the next day. We do a clay bar decontamination, machine polish, and SiO₂ ceramic coating panel by panel. Complimentary pickup and drop for East and Central Pune.',
  },
]

// ── Layout helpers ────────────────────────────────────────────────────────────

function GoldDivider() {
  return <div className="border-t border-gold-subtle" />
}

function SectionLabel({ children }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent-gold mb-3">
      {children}
    </p>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function CeramicCoatingPuneLanding() {
  const heroCTARef = useRef(null)
  const [stickyVisible, setStickyVisible] = useState(false)

  useEffect(() => {
    pixelTrack.viewContent('Ceramic Coating Pune LP')
  }, [])

  useEffect(() => {
    const el = heroCTARef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { threshold: 0 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Helmet>
        <title>Ceramic Coating Pune — Glossmeter Verified, 12-Month Guarantee | Carmica</title>
        <meta name="description" content="Ceramic coating in Pune with a documented gloss guarantee. We measure your paint score before and after every session. Free gloss check. New Kalyani Nagar studio." />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://carmica.in/lp/ceramic-coating-pune" />
      </Helmet>

      <div className="min-h-screen bg-bg-primary text-text-primary" style={{ paddingBottom: stickyVisible ? '72px' : '0' }}>

        {/* ── Trust bar ────────────────────────────────────────────────────── */}
        <div style={{ background: '#0d0d0d', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
          <p className="font-mono text-[11px] text-text-muted text-center py-2.5 px-4">
            📍 New Kalyani Nagar, Pune &nbsp;·&nbsp; Mon–Sat 9 AM – 7 PM
          </p>
        </div>

        {/* ── Logo ─────────────────────────────────────────────────────────── */}
        <div style={{ borderBottom: '1px solid rgba(201,168,76,0.1)' }} className="py-4 text-center">
          <span className="font-display font-semibold text-2xl text-text-primary tracking-tight">
            {BUSINESS_NAME}
          </span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-gold ml-2 mb-0.5 align-middle" aria-hidden="true" />
        </div>

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="min-h-[90svh] md:min-h-0 flex flex-col justify-center px-5 md:px-8 py-16 md:py-24 max-w-3xl mx-auto">
          <SectionLabel>Ceramic Coating · Pune</SectionLabel>

          <h1 className="font-display font-light leading-[1.08] mb-6" style={{ fontSize: 'clamp(40px,7.5vw,76px)' }}>
            Ceramic Coating<br />
            That Comes With{' '}
            <span className="text-accent-gold">Proof.</span>
          </h1>

          <p className="text-text-secondary leading-relaxed mb-8 max-w-lg text-[16px]">
            We measure your paint's gloss score before and after using a calibrated glossmeter.
            You see the number. The result is documented.
            And if the score drops below 85&nbsp;GU in the next 12 months — we fix it free.
          </p>

          <div ref={heroCTARef} className="flex flex-col sm:flex-row gap-3 mb-6">
            <WaBtn
              message={MSG_PRIMARY}
              label="Book Free Gloss Check on WhatsApp"
              className="w-full sm:w-auto justify-center py-4"
            />
            <CallBtn
              label={`Call — ${PHONE_DISPLAY}`}
              className="w-full sm:w-auto justify-center py-4"
            />
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
            {[
              'Free gloss check — no commitment',
              'East Pune pickup included',
              'Price shared on WhatsApp',
            ].map((item) => (
              <li key={item} className="font-mono text-[11px] text-text-muted flex items-center gap-1.5">
                <span className="text-accent-gold">—</span> {item}
              </li>
            ))}
          </ul>
        </section>

        <GoldDivider />

        {/* ── Social proof ─────────────────────────────────────────────────── */}
        <section style={{ background: '#0d0d0d' }} className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <SectionLabel>Pune Car Owners</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">Real Results. Measured Numbers.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="rounded-[4px] p-5 flex flex-col"
                  style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.12)' }}
                >
                  <p className="font-mono text-[17px] text-accent-gold mb-4 font-semibold">
                    {t.before}&nbsp;GU&nbsp;→&nbsp;{t.after}&nbsp;GU
                  </p>
                  <blockquote className="text-text-secondary text-[13px] leading-relaxed italic flex-1 mb-5">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }} className="pt-4">
                    <p className="text-text-primary text-sm font-medium">{t.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mt-0.5">
                      {t.car} · {t.area}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── Glossmeter proof ─────────────────────────────────────────────── */}
        <section className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <SectionLabel>Glossmeter Verified</SectionLabel>
            <h2 className="font-display text-h2 text-text-primary">
              We Measure What Others Just Promise
            </h2>
            <p className="text-text-secondary text-[15px] mt-4 leading-relaxed">
              A glossmeter measures paint reflectivity in Gloss Units. Most Pune cars sit at 60–75&nbsp;GU before treatment.
              After a Carmica ceramic coating session — 88–95&nbsp;GU. Documented. On paper. Before you leave the studio.
            </p>
          </div>

          <GlossCard />

          <div className="max-w-md mx-auto mt-10 text-center">
            <WaBtn
              message={MSG_PRIMARY}
              label="Check My Car's Score — Free"
              className="w-full justify-center py-4"
            />
            <p className="font-mono text-[11px] text-text-muted mt-3">No commitment. 10 minutes at the studio.</p>
          </div>
        </section>

        <GoldDivider />

        {/* ── Differentiators ───────────────────────────────────────────────── */}
        <section style={{ background: '#0d0d0d' }} className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <SectionLabel>Why Carmica</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">
                Not a Quick Coat and Goodbye.
              </h2>
            </div>

            <div className="space-y-4">
              {DIFFERENTIATORS.map((d) => (
                <div
                  key={d.number}
                  className="rounded-[4px] p-5"
                  style={{
                    background: '#141414',
                    border: '1px solid rgba(201,168,76,0.1)',
                    borderLeft: '3px solid #C9A84C',
                  }}
                >
                  <p className="font-mono text-[11px] text-accent-gold mb-1.5">{d.number}</p>
                  <h3 className="font-display text-h3 text-text-primary mb-1.5">{d.title}</h3>
                  <p className="text-text-secondary text-[14px] leading-relaxed">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <SectionLabel>Questions</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">Straight Answers</h2>
            </div>

            <div className="divide-y" style={{ borderColor: 'rgba(201,168,76,0.15)' }}>
              {FAQS.map((faq, i) => (
                <div key={faq.q} className={`py-6 ${i === 0 ? 'pt-0' : ''}`}>
                  <p className="text-text-primary font-medium text-[15px] mb-2">{faq.q}</p>
                  <p className="text-text-secondary text-[14px] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── Final CTA ────────────────────────────────────────────────────── */}
        <section
          className="px-5 md:px-8 py-16 md:py-24 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.05) 0%, transparent 60%)' }}
        >
          <div className="max-w-xl mx-auto">
            <h2 className="font-display text-h1 text-text-primary mb-4 leading-tight">
              Start With a Free Gloss Check.
            </h2>
            <p className="text-text-muted text-[15px] leading-relaxed mb-8 max-w-sm mx-auto">
              We measure your paint at the studio and show you the number.
              No commitment. Pricing shared on WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5">
              <WaBtn
                message={MSG_PRIMARY}
                label="Book on WhatsApp — It's Free"
                className="w-full sm:w-auto justify-center py-4"
              />
              <CallBtn
                label={`Call — ${PHONE_DISPLAY}`}
                className="w-full sm:w-auto justify-center py-4"
              />
            </div>

            <p className="font-mono text-[11px] text-text-muted">
              New Kalyani Nagar, Pune &nbsp;·&nbsp; Mon–Sat, 9 AM – 7 PM
            </p>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────────────────────── */}
        <div style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }} className="py-6 text-center px-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-text-muted">{ADDRESS_FULL}</p>
            <p className="font-mono text-[11px] text-text-muted">
              © {new Date().getFullYear()} {BUSINESS_NAME}
            </p>
          </div>
        </div>

      </div>

      {/* ── Sticky mobile bar ────────────────────────────────────────────────── */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-transform duration-300 ${
          stickyVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ background: '#141414', borderTop: '1px solid rgba(201,168,76,0.3)' }}
        aria-hidden={!stickyVisible}
      >
        <div className="flex gap-2 p-3">
          <WaBtn
            message={MSG_PRIMARY}
            label="WhatsApp Us"
            className="flex-1 justify-center py-3.5 text-[13px]"
          />
          <a
            href={telHref()}
            className="btn-secondary px-5 flex-shrink-0 flex items-center gap-1.5 py-3.5 text-[13px]"
          >
            <PhoneIcon />
            Call
          </a>
        </div>
      </div>
    </>
  )
}
