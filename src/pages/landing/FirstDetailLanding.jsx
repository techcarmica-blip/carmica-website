import { useRef, useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  BUSINESS_NAME,
  ADDRESS_LINE,
  whatsappUrl,
  telHref,
  googleMapsUrl,
  pixelTrack,
  gadsTrack,
} from '../../constants/site'

function getGclid() {
  try {
    return new URLSearchParams(window.location.search).get('gclid') || ''
  } catch {
    return ''
  }
}

function buildWaMessage(gclid) {
  const base = 'Hi, I want to book a car wash'
  return gclid ? `${base} [ref:${gclid}]` : base
}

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

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0 text-accent-gold mt-0.5" aria-hidden="true">
      <path d="M4 10l4.5 4.5L16 6" />
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#ef4444' }} aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0 text-accent-gold" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  )
}

// ── CTA buttons ───────────────────────────────────────────────────────────────

function WaBtn({ label, className = '' }) {
  const gclid = getGclid()
  return (
    <a
      href={whatsappUrl(buildWaMessage(gclid))}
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

function CallBtn({ label = 'Call Carmica Now', className = '' }) {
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

// ── Data ──────────────────────────────────────────────────────────────────────

const HERO_INCLUDES = [
  'Ceramic shampoo wash',
  'Wax-based gloss finish',
  'Interior vacuum cleaning',
  'Tyre and alloy cleaning',
  'Free paint health checkup',
  'Maintenance consultation',
]

const WHAT_YOU_GET = [
  {
    title: 'Ceramic Shampoo Exterior Wash',
    body: 'Safely removes dust, dirt and road grime while improving surface gloss.',
  },
  {
    title: 'Wax-Based Gloss Finish',
    body: 'Gives your car a cleaner, shinier and more premium road presence.',
  },
  {
    title: 'Interior Vacuum Cleaning',
    body: 'Seats, mats, floor and boot area are vacuumed for a cleaner cabin feel.',
  },
  {
    title: 'Tyre And Alloy Cleaning',
    body: 'Tyres and alloys are cleaned properly because clean wheels change the complete look of the car.',
  },
  {
    title: 'Free Paint Health Checkup',
    body: 'We check your paint for swirl marks, scratches, dullness, water marks and coating condition.',
  },
  {
    title: 'Maintenance Consultation',
    body: 'We guide you on how to maintain your car without damaging the paint through wrong washing habits.',
  },
]

const AVOID = [
  'No dirty cloth wiping',
  'No dry dusting',
  'No harsh chemical wash',
  'No rough scrubbing',
  'No cheap shine polish',
]

const FOCUS = [
  'Safe cleaning',
  'Better gloss',
  'Fresh interiors',
  'Cleaner wheels',
  'Paint condition check',
  'Correct maintenance advice',
]

const REVIEWS = [
  {
    text: 'Excellent car wash and detailing service. The car looked much cleaner and glossier than a regular wash.',
  },
  {
    text: 'Professional staff and very good attention to detail. They explained the right way to maintain the car paint.',
  },
  {
    text: 'Great experience. The finish after the wash was really good, especially for a dark-colored car.',
  },
  {
    text: 'Better than normal car wash places. The team knows about paint, coating and proper car care.',
  },
]

const SERVICE_AREAS = [
  'Kalyani Nagar', 'Wadgaon Sheri', 'Viman Nagar', 'Kharadi',
  'Magarpatta', 'Mundhwa', 'Yerwada', 'Nagar Road',
]

const FAQS = [
  {
    q: 'What is included in ₹399?',
    a: 'Ceramic shampoo exterior wash, wax-based gloss finish, interior vacuum cleaning, tyre and alloy cleaning, paint health checkup and maintenance consultation.',
  },
  {
    q: 'Is this a regular car wash?',
    a: 'No. This is a premium paint-safe wash designed for car owners who want better care than a normal local or society wash.',
  },
  {
    q: 'How long does it take?',
    a: 'Usually 45 to 60 minutes, depending on the car condition.',
  },
  {
    q: 'Is interior cleaning included?',
    a: 'Yes. Basic interior vacuum cleaning is included.',
  },
  {
    q: 'Can I get the wash today?',
    a: 'Yes, same-day slots are usually available. Call or WhatsApp to check the nearest available slot.',
  },
  {
    q: 'Is this suitable for black cars?',
    a: 'Yes. Black cars need safer washing because swirl marks and scratches are more visible on dark paint.',
  },
  {
    q: 'Is this full detailing?',
    a: 'No. This is a premium maintenance wash. Detailing, polishing, ceramic coating, graphene coating and PPF are separate services.',
  },
  {
    q: 'Do I need to book before visiting?',
    a: 'Yes. Book on call or WhatsApp so we can reserve your slot.',
  },
  {
    q: 'Where is Carmica located?',
    a: 'Carmica Auto Detail is located in Wadgaon Sheri, Pune, close to Kalyani Nagar, Viman Nagar and Kharadi.',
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

export default function FirstDetailLanding() {
  const heroCTARef = useRef(null)
  const [stickyVisible, setStickyVisible] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    pixelTrack.viewContent('₹399 Car Wash LP')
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
        <title>Premium Car Wash Near Me, Pune — ₹399 | Carmica</title>
        <meta name="description" content="Premium car wash near me in Pune at ₹399. Ceramic shampoo, wax finish, interior vacuum & free paint checkup. Wadgaon Sheri studio. Same-day slots. WhatsApp us." />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://carmica.in/lp/car-wash" />
      </Helmet>

      <div className="min-h-screen bg-bg-primary text-text-primary" style={{ paddingBottom: stickyVisible ? '72px' : '0' }}>

        {/* ── Trust bar ────────────────────────────────────────────────────── */}
        <div style={{ background: '#0d0d0d', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
          <p className="font-mono text-[11px] text-text-muted text-center py-2.5 px-4">
            📍 Wadgaon Sheri, Pune &nbsp;·&nbsp; Mon–Sat 9 AM – 7 PM &nbsp;·&nbsp; 4.9★ Google Rated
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
        <section className="px-5 md:px-8 py-14 md:py-20 max-w-3xl mx-auto">
          <SectionLabel>Premium Car Wash · Pune</SectionLabel>

          <h1 className="font-display font-light leading-[1.08] mb-5" style={{ fontSize: 'clamp(36px,6.5vw,68px)' }}>
            Premium Car Wash<br />
            Near Kalyani Nagar, Pune
          </h1>

          <p className="text-text-secondary leading-relaxed mb-8 max-w-lg text-[16px]">
            Society washes are scratching your car every week.
            Here's a safer option —{' '}
            <strong className="text-text-primary">₹399.</strong>
          </p>

          {/* Price block */}
          <div
            className="inline-flex items-baseline gap-3 rounded-[4px] px-6 py-4 mb-8"
            style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.2)' }}
          >
            <span className="font-display font-semibold text-accent-gold" style={{ fontSize: 'clamp(40px,7vw,60px)' }}>
              ₹399
            </span>
            <div>
              <p className="font-mono text-[11px] text-text-muted line-through">Usually ₹999</p>
              <p className="font-mono text-[11px] text-accent-gold uppercase tracking-[0.2em]">First-time offer</p>
            </div>
          </div>

          {/* Includes */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8 max-w-lg">
            {HERO_INCLUDES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckIcon />
                <span className="text-text-secondary text-[14px]">{item}</span>
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div ref={heroCTARef} className="flex flex-col sm:flex-row gap-3 mb-6">
            <WaBtn
              label="WhatsApp To Book Slot"
              className="w-full sm:w-auto justify-center py-4"
            />
            <CallBtn
              label="Call Carmica Now"
              className="w-full sm:w-auto justify-center py-4"
            />
          </div>

          {/* Trust line */}
          <p className="font-mono text-[11px] text-text-muted">
            Book in 30 seconds &nbsp;·&nbsp; Same-day slots available &nbsp;·&nbsp; Pay at studio
          </p>
        </section>

        <GoldDivider />

        {/* ── Before / After ───────────────────────────────────────────────── */}
        <section style={{ background: '#0d0d0d' }} className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <SectionLabel>Visual Proof</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">
                See The Difference After One Premium Wash
              </h2>
              <p className="text-text-secondary text-[15px] mt-3 leading-relaxed max-w-lg mx-auto">
                A dusty car can look dull even when the paint is good. Carmica Premium Wash gives your car a cleaner, glossier and fresher look using a paint-safe wash process.
              </p>
            </div>

            <picture>
              <source srcSet="/images/before-after-wash.webp" type="image/webp" />
              <img
                src="/images/before-after-wash.png"
                alt="Before and after premium car wash at Carmica — Land Rover Defender transformed from mud-covered to showroom clean"
                className="w-full rounded-[4px]"
                style={{ border: '1px solid rgba(201,168,76,0.15)' }}
                width="1200"
                height="676"
                loading="lazy"
              />
            </picture>

            <div className="flex justify-between mt-3 px-1">
              <p className="font-mono text-[11px] text-text-muted">Dusty paint. Dirty wheels. Dull finish.</p>
              <p className="font-mono text-[11px] text-accent-gold">Clean paint. Better gloss. Fresh road presence.</p>
            </div>

            <div
              className="mt-6 rounded-[4px] px-5 py-3 text-center"
              style={{ background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.15)' }}
            >
              <p className="font-mono text-[11px] text-text-muted">
                This is a premium maintenance wash. Scratch removal, polishing, ceramic coating and detailing are separate services.
              </p>
            </div>

            <div className="mt-8 text-center">
              <WaBtn
                label="WhatsApp To Book ₹399 Wash"
                className="justify-center py-4"
              />
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── What You Get ─────────────────────────────────────────────────── */}
        <section className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <SectionLabel>What's Included</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">Carmica Premium Wash Includes</h2>
            </div>

            <div className="space-y-4">
              {WHAT_YOU_GET.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[4px] p-5"
                  style={{
                    background: '#141414',
                    border: '1px solid rgba(201,168,76,0.1)',
                    borderLeft: '3px solid #C9A84C',
                  }}
                >
                  <h3 className="font-display text-h3 text-text-primary mb-1.5">{item.title}</h3>
                  <p className="text-text-secondary text-[14px] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <CallBtn label="Call Now To Book" className="justify-center py-4" />
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── Why Not Society Wash ─────────────────────────────────────────── */}
        <section style={{ background: '#0d0d0d' }} className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <SectionLabel>Why It Matters</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">
                Regular Washing Can Slowly Damage Your Car Paint.
              </h2>
              <p className="text-text-secondary text-[15px] mt-4 leading-relaxed max-w-lg mx-auto">
                Most society washes and local car washes use dirty cloths, harsh chemicals and rough wiping methods. That is why many cars start getting swirl marks, dullness and fine scratches within a few months. Carmica uses a safer wash process designed for premium cars.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className="rounded-[4px] p-5"
                style={{ background: '#141414', border: '1px solid rgba(239,68,68,0.2)' }}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] mb-4" style={{ color: '#ef4444' }}>
                  What We Avoid
                </p>
                <ul className="space-y-3">
                  {AVOID.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CrossIcon />
                      <span className="text-text-secondary text-[13px]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-[4px] p-5"
                style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.2)' }}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-gold mb-4">
                  What We Focus On
                </p>
                <ul className="space-y-3">
                  {FOCUS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckIcon />
                      <span className="text-text-secondary text-[13px]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── Reviews ──────────────────────────────────────────────────────── */}
        <section className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <SectionLabel>Google Reviews</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">
                Trusted By Premium Car Owners In Pune
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {REVIEWS.map((r, i) => (
                <div
                  key={i}
                  className="rounded-[4px] p-5 flex flex-col gap-3"
                  style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.12)' }}
                >
                  <p className="font-mono text-[12px] text-accent-gold">★★★★★</p>
                  <blockquote className="text-text-secondary text-[13px] leading-relaxed italic flex-1">
                    &ldquo;{r.text}&rdquo;
                  </blockquote>
                  <p className="font-mono text-[10px] text-text-muted uppercase tracking-[0.2em]">
                    — Google Review
                  </p>
                </div>
              ))}
            </div>

            <p className="text-center text-text-muted text-[13px] mb-8">
              See why car owners from Kalyani Nagar, Viman Nagar, Kharadi and Wadgaon Sheri trust Carmica.
            </p>

            <div className="text-center">
              <WaBtn
                label="WhatsApp To Book ₹399 Wash"
                className="justify-center py-4"
              />
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── Location ─────────────────────────────────────────────────────── */}
        <section style={{ background: '#0d0d0d' }} className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <SectionLabel>Find Us</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">
                Car Wash Near You In Pune
              </h2>
              <p className="text-text-secondary text-[15px] mt-4 leading-relaxed max-w-lg mx-auto">
                Carmica Auto Detail is located in Wadgaon Sheri, close to Kalyani Nagar, Viman Nagar, Kharadi, Magarpatta and Nagar Road. If you are searching for a car wash near me in this area, visit Carmica for a cleaner, safer and more premium wash experience.
              </p>
            </div>

            {/* Service areas */}
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="font-mono text-[11px] px-3 py-1.5 rounded-[4px] text-text-secondary"
                  style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.15)' }}
                >
                  {area}
                </span>
              ))}
            </div>

            {/* Address */}
            <div
              className="rounded-[4px] p-5 mb-6 flex items-start gap-3"
              style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.15)' }}
            >
              <MapPinIcon />
              <div>
                <p className="text-text-primary text-[14px] font-medium mb-0.5">{BUSINESS_NAME}</p>
                <p className="text-text-secondary text-[13px]">{ADDRESS_LINE}</p>
                <p className="font-mono text-[11px] text-text-muted mt-1">Near Kalyani Nagar / Viman Nagar / Kharadi</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={googleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary gap-2 flex-1 justify-center py-4"
                onClick={() => pixelTrack.contact('Get Directions')}
              >
                <MapPinIcon />
                Get Directions To Carmica
              </a>
              <CallBtn label="Call Carmica Now" className="flex-1 justify-center py-4" />
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section className="px-5 md:px-8 py-14 md:py-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <SectionLabel>Questions</SectionLabel>
              <h2 className="font-display text-h2 text-text-primary">Frequently Asked Questions</h2>
            </div>

            <div className="divide-y" style={{ borderColor: 'rgba(201,168,76,0.15)' }}>
              {FAQS.map((faq, i) => (
                <div key={faq.q}>
                  <button
                    className="w-full text-left py-5 flex items-start justify-between gap-4 focus:outline-none"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span className="text-text-primary font-medium text-[15px]">{faq.q}</span>
                    <span className="font-mono text-accent-gold text-lg flex-shrink-0 leading-none mt-0.5">
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === i && (
                    <p className="text-text-secondary text-[14px] leading-relaxed pb-5">
                      {faq.a}
                    </p>
                  )}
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
            <h2 className="font-display text-h1 text-text-primary mb-3 leading-tight">
              Stop Searching For A Better Car Wash Near Me.
            </h2>
            <p className="text-text-muted text-[15px] leading-relaxed mb-6 max-w-sm mx-auto">
              Choose a paint-safe premium wash at Carmica. Book your first visit today.
            </p>

            <div
              className="inline-flex items-baseline gap-3 rounded-[4px] px-6 py-4 mb-8"
              style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.2)' }}
            >
              <span className="font-display font-semibold text-accent-gold text-5xl">₹399</span>
              <div className="text-left">
                <p className="font-mono text-[11px] text-text-muted line-through">Usually ₹999</p>
                <p className="font-mono text-[11px] text-accent-gold uppercase tracking-[0.2em]">First-time offer</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5">
              <WaBtn
                label="WhatsApp To Book Slot"
                className="w-full sm:w-auto justify-center py-4"
              />
              <CallBtn
                label="Call Carmica Now"
                className="w-full sm:w-auto justify-center py-4"
              />
            </div>

            <p className="font-mono text-[11px] text-text-muted">
              Book in 30 seconds &nbsp;·&nbsp; Same-day slots available
            </p>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────────────────────── */}
        <div style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }} className="py-6 text-center px-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-text-muted">{ADDRESS_LINE}</p>
            <p className="font-mono text-[11px] text-text-muted">
              Wadgaon Sheri, Pune &nbsp;·&nbsp; Near Kalyani Nagar, Viman Nagar & Kharadi &nbsp;·&nbsp; 4.9★ Google Rated
            </p>
            <p className="font-mono text-[11px] text-text-muted mt-1">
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
          <CallBtn
            label="Call Now"
            className="flex-1 justify-center py-3.5 text-[13px]"
          />
          <WaBtn
            label="WhatsApp To Book"
            className="flex-1 justify-center py-3.5 text-[13px]"
          />
        </div>
      </div>
    </>
  )
}
