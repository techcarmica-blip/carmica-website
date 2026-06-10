import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { BUSINESS_NAME, ADDRESS_FULL, STUDIO_CITY_LINE } from '../../constants/site'

const PDF_URL = '/downloads/new-suv-paint-protection-guide-carmica.pdf'
const PDF_FILENAME = 'new-suv-paint-protection-guide-carmica.pdf'

// ── Tracking ──────────────────────────────────────────────────────────────────
// Pushes named custom events to dataLayer; GTM picks these up — no gtag code needed in source.
function trackEvent(event) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event })
}

// ── Download CTA ──────────────────────────────────────────────────────────────

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  )
}

function DownloadBtn({ label, className = '' }) {
  return (
    <a
      href={PDF_URL}
      download={PDF_FILENAME}
      className={`btn-primary gap-2 ${className}`}
      onClick={() => trackEvent('pdf_guide_download')}
    >
      <DownloadIcon />
      {label}
    </a>
  )
}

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

// ── Data ──────────────────────────────────────────────────────────────────────

const VALUE_POINTS = [
  'Why new cars lose their showroom shine within months',
  'How everyday society washing creates swirl marks',
  'The washing habits that silently damage your paint',
  'How to protect paint from Pune dust, rain and UV exposure',
  'What to do in the first 30 days after buying a new SUV',
  'When ceramic coating actually makes sense — and when it doesn’t',
]

const CHAPTERS = [
  { n: '01', t: 'Why new SUV paint gets dull early' },
  { n: '02', t: 'The society wash problem' },
  { n: '03', t: 'Safe weekly washing routine' },
  { n: '04', t: 'Mistakes to avoid' },
  { n: '05', t: 'Ceramic coating, explained simply' },
  { n: '06', t: 'New SUV 30-day paint protection checklist' },
]

const TRUST_POINTS = [
  'Works daily with new SUVs, black cars and premium paint finishes',
  'Hands-on experience with ceramic coating, gloss restoration and paint protection',
  'Focused on practical maintenance advice — not confusing technical jargon',
  `Studio based in ${STUDIO_CITY_LINE}`,
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ThankYouSuvGuideLanding() {
  const engagedRef = useRef(false)

  useEffect(() => {
    trackEvent('thank_you_page_view')
  }, [])

  useEffect(() => {
    function onScroll() {
      if (engagedRef.current) return
      const scrolled = window.scrollY + window.innerHeight
      const total = document.documentElement.scrollHeight
      if (total > 0 && scrolled / total >= 0.75) {
        engagedRef.current = true
        trackEvent('guide_page_engaged')
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Helmet>
        <title>Your Free SUV Paint Protection Guide Is Ready | Carmica</title>
        <meta name="description" content="Download a free practical guide to protect your new SUV's paint from Pune dust, society washing damage, rain marks and hard water spots." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-bg-primary text-text-primary">

        {/* ── Logo ─────────────────────────────────────────────────────────── */}
        <div style={{ borderBottom: '1px solid rgba(201,168,76,0.1)' }} className="py-4 text-center">
          <span className="font-display font-semibold text-2xl text-text-primary tracking-tight">
            {BUSINESS_NAME}
          </span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-gold ml-2 mb-0.5 align-middle" aria-hidden="true" />
        </div>

        {/* ── 1. Confirmation hero ─────────────────────────────────────────── */}
        <section className="px-5 md:px-8 py-16 md:py-24 max-w-3xl mx-auto text-center">
          <SectionLabel>Thank You</SectionLabel>

          <h1 className="font-display font-light leading-[1.08] mb-6" style={{ fontSize: 'clamp(36px,6.5vw,64px)' }}>
            Your Free SUV Paint<br />Protection Guide Is{' '}
            <span className="text-accent-gold">Ready.</span>
          </h1>

          <p className="text-text-secondary leading-relaxed mb-8 max-w-xl mx-auto text-[16px]">
            Thank you for your interest. We&rsquo;ve prepared a practical guide to help you protect your new SUV
            from society washing damage, Pune dust, rain marks, hard water spots and early paint dullness.
          </p>

          <DownloadBtn label="Download Free Guide" className="w-full sm:w-auto justify-center py-4 px-8 mx-auto" />

          <p className="font-mono text-[11px] text-text-muted mt-4">
            No payment required. No booking required. Just a useful guide for new SUV owners.
          </p>
        </section>

        <GoldDivider />

        {/* ── 2. Value promise ─────────────────────────────────────────────── */}
        <section style={{ background: '#0d0d0d' }} className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <SectionLabel>Inside The Guide</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">What You&rsquo;ll Learn Inside</h2>
            </div>

            <ul className="space-y-3">
              {VALUE_POINTS.map((point) => (
                <li
                  key={point}
                  className="rounded-[4px] p-4 flex items-start gap-3"
                  style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.12)' }}
                >
                  <span className="text-accent-gold mt-0.5">—</span>
                  <span className="text-text-secondary text-[14px] leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <GoldDivider />

        {/* ── 3. Why we created this guide ──────────────────────────────────── */}
        <section className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto text-center">
            <SectionLabel>Why This Exists</SectionLabel>
            <h2 className="font-display text-h2 text-text-primary mb-5">
              Most Paint Damage Starts Before Owners Notice It
            </h2>
            <p className="text-text-secondary text-[15px] leading-relaxed max-w-xl mx-auto">
              Many new SUV owners believe paint damage happens after years of use. In reality, dullness,
              swirl marks and water spots often start within the first few weeks — because of wrong washing,
              dry wiping, dirty cloths and hard water.
            </p>
            <p className="text-text-secondary text-[15px] leading-relaxed max-w-xl mx-auto mt-3">
              This guide was created to help new SUV owners avoid those early mistakes.
            </p>
          </div>
        </section>

        <GoldDivider />

        {/* ── 4. Trust-building ─────────────────────────────────────────────── */}
        <section style={{ background: '#0d0d0d' }} className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <SectionLabel>Built On Experience</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">Built From Real Detailing Experience</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div
                className="rounded-[4px] aspect-[4/3]"
                style={{
                  background: 'linear-gradient(135deg, #1e1e1e 0%, #141414 60%, #0d0d0d 100%)',
                  border: '1px solid rgba(201,168,76,0.15)',
                }}
                aria-hidden="true"
              />
              <ul className="space-y-3">
                {TRUST_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="text-accent-gold mt-0.5">—</span>
                    <span className="text-text-secondary text-[14px] leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── 5. What's inside (chapter preview) ────────────────────────────── */}
        <section className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <SectionLabel>Guide Preview</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">What&rsquo;s Inside The Free Guide</h2>
            </div>

            <div className="space-y-3 mb-10">
              {CHAPTERS.map((c) => (
                <div
                  key={c.n}
                  className="rounded-[4px] p-4 flex items-center gap-4"
                  style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.1)', borderLeft: '3px solid #C9A84C' }}
                >
                  <span className="font-mono text-[11px] text-accent-gold">{c.n}</span>
                  <span className="text-text-primary text-[14px]">{c.t}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <DownloadBtn label="Download The Free Guide" className="w-full sm:w-auto justify-center py-4 px-8 mx-auto" />
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── 6. Soft brand section ──────────────────────────────────────────── */}
        <section style={{ background: '#0d0d0d' }} className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-xl mx-auto text-center">
            <SectionLabel>About Carmica</SectionLabel>
            <h2 className="font-display text-h2 text-text-primary mb-5">A Studio Built Around The Finish</h2>
            <p className="text-text-secondary text-[15px] leading-relaxed">
              Carmica is a premium auto detailing studio in {STUDIO_CITY_LINE}, focused on helping car owners
              preserve gloss, finish and long-term paint condition through safe detailing, ceramic coating
              and paint protection services.
            </p>
          </div>
        </section>

        <GoldDivider />

        {/* ── 7. Final download ──────────────────────────────────────────────── */}
        <section
          className="px-5 md:px-8 py-16 md:py-24 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.05) 0%, transparent 60%)' }}
        >
          <div className="max-w-xl mx-auto">
            <h2 className="font-display text-h1 text-text-primary mb-4 leading-tight">
              Download Your Free SUV<br />Paint Protection Guide
            </h2>
            <p className="text-text-muted text-[15px] leading-relaxed mb-8 max-w-sm mx-auto">
              Keep this guide saved on your phone and share it with anyone who washes or maintains your car.
            </p>

            <DownloadBtn label="Download PDF Guide" className="w-full sm:w-auto justify-center py-4 px-8 mx-auto" />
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
    </>
  )
}
