import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import SEOHead from '../components/ui/SEOHead'
import SectionWrapper from '../components/ui/SectionWrapper'
import GlossNumber from '../components/ui/GlossNumber'
import Card from '../components/ui/Card'
import WhatsAppButton, { WhatsAppButton as WABtn } from '../components/ui/WhatsAppCTA'
import { plans } from '../data/plans'
import { testimonials } from '../data/testimonials'
import {
  ADDRESS_SCHEMA,
  BRAND_NAME_SHORT,
  BUSINESS_NAME,
  PHONE_E164,
  SALE_EMAIL,
  SITE_URL,
  STUDIO_CITY_LINE,
  STUDIO_HOURS_LABEL,
  STUDIO_NEIGHBORHOOD,
  POSTAL_CODE,
  googleMapsUrl,
} from '../constants/site'

const CheckIcon = () => (
  <svg className="w-4 h-4 text-accent-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

const TrustBadge = ({ children }) => (
  <span className="inline-flex items-center gap-1.5 text-sm text-text-secondary">
    <span className="text-accent-gold">✓</span>
    {children}
  </span>
)

// Glossmeter visual panel
const GlossmeterVisual = () => (
  <div className="relative w-full max-w-sm mx-auto">
    {/* Ambient gold glow behind card */}
    <div
      className="absolute -inset-4 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)' }}
      aria-hidden="true"
    />

    <div
      className="relative rounded-[4px] overflow-hidden border border-gold-subtle"
      style={{ background: '#111' }}
    >
      {/* ── CAR PAINT SURFACE ── */}
      <div
        className="relative overflow-hidden"
        style={{ height: '220px', background: 'linear-gradient(145deg, #0d0d0d 0%, #181818 45%, #111 100%)' }}
      >
        {/* Deep gloss reflection — main highlight sweep */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(110deg, transparent 20%, rgba(201,168,76,0.18) 45%, rgba(255,245,200,0.08) 50%, transparent 65%)',
          }}
          aria-hidden="true"
        />
        {/* Secondary softer reflection */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(160deg, transparent 50%, rgba(201,168,76,0.06) 75%, transparent 90%)',
          }}
          aria-hidden="true"
        />
        {/* Vignette edges */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)' }}
          aria-hidden="true"
        />

        {/* Glossmeter device — top-center, overlapping paint */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
          {/* Device body */}
          <div
            className="w-16 h-28 relative flex flex-col items-center"
            style={{
              background: 'linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%)',
              border: '1px solid rgba(201,168,76,0.25)',
              borderTop: 'none',
              borderBottomLeftRadius: '40px',
              borderBottomRightRadius: '40px',
            }}
          >
            {/* Gold accent stripe */}
            <div className="w-full h-px bg-accent-gold/30 mt-3" />
            {/* Screen on device */}
            <div className="mt-3 w-8 h-5 rounded-sm flex items-center justify-center"
              style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}>
              <span className="font-mono text-[8px] text-accent-gold font-semibold">GU</span>
            </div>
            {/* Measurement foot */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-4"
              style={{
                background: 'linear-gradient(180deg, #1a1a1a, #111)',
                border: '1px solid rgba(201,168,76,0.3)',
                borderTop: 'none',
                borderBottomLeftRadius: '4px',
                borderBottomRightRadius: '4px',
              }}
            />
            {/* Measurement light beam */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6"
              style={{
                height: '30px',
                marginBottom: '-30px',
                background: 'linear-gradient(180deg, rgba(201,168,76,0.35) 0%, rgba(201,168,76,0.05) 80%, transparent 100%)',
                clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* "AFTER SESSION" label bottom-left of paint area */}
        <div className="absolute bottom-3 left-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent-gold/60">Studio verified</p>
        </div>
      </div>

      {/* ── READOUT PANEL ── */}
      <div className="p-5 border-t border-gold-subtle" style={{ background: '#0e0e0e' }}>
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[10px] text-text-muted uppercase tracking-[0.3em]">Gloss Reading</span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-accent-gold/60">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-pulse inline-block" />
            LIVE
          </span>
        </div>

        {/* Before → After */}
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <p className="font-mono text-[9px] text-text-muted uppercase tracking-widest mb-1">Before</p>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-3xl font-semibold leading-none" style={{ color: '#555' }}>67</span>
              <span className="font-mono text-xs" style={{ color: '#444' }}>GU</span>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center pb-1">
            <svg className="w-8 h-4" viewBox="0 0 32 16" fill="none">
              <path d="M2 8 L26 8 M22 3 L28 8 L22 13" stroke="rgba(201,168,76,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className="text-right">
            <p className="font-mono text-[9px] text-accent-gold/60 uppercase tracking-widest mb-1">After</p>
            <div className="flex items-baseline gap-1 justify-end">
              <span className="font-mono text-5xl font-semibold text-accent-gold leading-none">91</span>
              <span className="font-mono text-base text-accent-gold/70">GU</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 rounded-full overflow-hidden mb-3" style={{ background: '#1e1e1e' }}>
          <div
            className="h-full rounded-full"
            style={{ width: '91%', background: 'linear-gradient(to right, rgba(201,168,76,0.5), #C9A84C)' }}
          />
        </div>

        {/* Guarantee badge */}
        <div
          className="flex items-center justify-between px-3 py-2 rounded-[4px]"
          style={{ background: 'rgba(42,107,74,0.15)', border: '1px solid rgba(42,107,74,0.3)' }}
        >
          <span className="text-xs text-text-secondary">1-Year Gloss Guarantee</span>
          <span className="font-mono text-xs font-semibold" style={{ color: '#4ade80' }}>≥ 85 GU</span>
        </div>
      </div>
    </div>
  </div>
)

// SECTION 1 — HERO
const Hero = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-bg-primary">
    {/* Radial backdrop */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse 70% 70% at 70% 50%, rgba(201,168,76,0.05) 0%, transparent 65%)',
      }}
      aria-hidden="true"
    />
    <div className="section-wrapper relative z-10 py-24 lg:py-32 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 lg:gap-16 items-center">

        {/* Left — text */}
        <div>
          <p className="font-mono text-accent-gold text-xs uppercase tracking-[0.3em] mb-6">
            Pune · {STUDIO_NEIGHBORHOOD} Studio
          </p>

          <h1 className="font-display font-light text-hero text-text-primary leading-[1.05] tracking-tight mb-6">
            Pune&apos;s First<br />
            <span className="text-gradient-gold">Gloss-Guaranteed</span><br />
            Car Care Studio
          </h1>

          <p className="text-lg sm:text-xl text-text-secondary max-w-2xl leading-relaxed mb-10">
            We don&apos;t just detail your car — we measure the result. Every {BRAND_NAME_SHORT} service is verified with a calibrated glossmeter, and your gloss score is guaranteed for 12 months.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <WABtn
              label="Book Your Studio Visit"
              message="Hi, I'd like to book a studio visit for my car."
              className="sm:w-auto"
            />
            <Link to="/plans" className="btn-secondary sm:w-auto text-center">
              See Our Plans →
            </Link>
          </div>

          {/* Trust bar */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-8 border-t border-gold-subtle">
            <TrustBadge>Studio in {STUDIO_NEIGHBORHOOD}</TrustBadge>
            <TrustBadge>Glossmeter Verified</TrustBadge>
            <TrustBadge>Complimentary Pickup & Drop</TrustBadge>
            <TrustBadge>1-Year Guarantee</TrustBadge>
          </div>
        </div>

        {/* Right — glossmeter visual */}
        <div className="hidden lg:flex items-center justify-center">
          <GlossmeterVisual />
        </div>

      </div>
    </div>
  </section>
)

// SECTION 2 — THE PROBLEM
const Problem = () => (
  <SectionWrapper className="bg-bg-surface">
    <div className="max-w-3xl mx-auto">
      <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4 text-center">The Problem</p>
      <h2 className="font-display font-light text-h2 text-text-primary mb-8 text-center">
        Your Car Cost ₹12–25 Lakhs.<br />
        Its Protection Deserves More Than a One-Time Coating.
      </h2>
      <div className="space-y-5 text-text-secondary text-left leading-relaxed">
        <p>
          Most car owners in Pune get a ceramic coating done once — at a roadside shop or a dealership accessory counter — and assume the job is permanent. It isn&apos;t.
        </p>
        <p>
          Ceramic coatings degrade. UV exposure, acid rain, Pune&apos;s monsoon, and the wrong shampoo all accelerate the process. Without documented maintenance, you wouldn&apos;t even know your coating has stopped working — until the paint starts oxidising.
        </p>
        <p className="text-text-primary font-medium">
          {BUSINESS_NAME} was built to fix this. Our studio provides documented, repeatable, guaranteed paint protection — not just a one-time service you hope worked.
        </p>
      </div>
    </div>
  </SectionWrapper>
)

// SECTION 3 — 3 PILLARS
const pillars = [
  {
    number: '01',
    title: 'The Studio',
    body: `Every ${BRAND_NAME_SHORT} service is performed at our controlled studio environment in ${STUDIO_NEIGHBORHOOD} — not a parking lot, not an open-air bay. A proper space with the right lighting, temperature, and equipment to do the job correctly.`,
  },
  {
    number: '02',
    title: 'The Measurement',
    body: 'Before every service, we take a glossmeter reading of your car\'s paint. After the service, we take another. You see both numbers. We document both numbers. No guesswork.',
  },
  {
    number: '03',
    title: 'The Guarantee',
    body: 'Your gloss score is guaranteed to stay above 85 GU for 12 months. If it drops, you come back — and we restore it at zero cost.',
  },
]

const Pillars = () => (
  <SectionWrapper>
    <div className="text-center mb-14">
      <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">How We Work</p>
      <h2 className="font-display font-light text-h2 text-text-primary">
        Studio Precision. Documented Results. Annual Guarantee.
      </h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {pillars.map((p) => (
        <Card key={p.number} className="p-8 flex flex-col gap-4">
          <span className="font-mono text-4xl font-semibold text-accent-gold/30 leading-none">{p.number}</span>
          <h3 className="font-display font-semibold text-h3 text-text-primary">{p.title}</h3>
          <p className="text-text-secondary leading-relaxed text-sm">{p.body}</p>
        </Card>
      ))}
    </div>
  </SectionWrapper>
)

// SECTION 4 — PLANS SNAPSHOT
const PlansSnapshot = () => (
  <SectionWrapper className="bg-bg-surface">
    <div className="text-center mb-14">
      <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Annual Plans</p>
      <h2 className="font-display font-light text-h2 text-text-primary">
        One Annual Plan. Everything Included.
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {plans.map((plan) => (
        <Card
          key={plan.id}
          className={`p-8 relative flex flex-col gap-5 ${plan.featured ? 'ring-1 ring-accent-gold/40' : ''}`}
        >
          {plan.featured && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-gold text-bg-primary text-xs font-medium uppercase tracking-widest px-4 py-1 rounded-full">
              Most Popular
            </span>
          )}
          <div>
            <h3 className="font-display font-semibold text-2xl text-text-primary mb-1">{plan.name}</h3>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-3xl font-semibold text-accent-gold">{plan.price}</span>
              <span className="text-sm text-text-secondary">{plan.priceNote}</span>
            </div>
          </div>
          <ul className="space-y-3 flex-1">
            {plan.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-sm text-text-secondary">
                  {f.label}
                  {f.detail && <span className="text-text-muted"> — {f.detail}</span>}
                </span>
              </li>
            ))}
          </ul>
          <WABtn
            label={`Book ${plan.name}`}
            message={`Hi, I'd like to book the ${plan.name} plan for my car.`}
            variant={plan.featured ? 'primary' : 'secondary'}
            className="mt-2 w-full justify-center"
          />
        </Card>
      ))}
    </div>

    <div className="text-center mt-10">
      <Link to="/plans" className="text-sm text-accent-gold hover:text-accent-gold/80 transition-colors">
        View Full Plan Details →
      </Link>
    </div>
  </SectionWrapper>
)

// SECTION 5 — GLOSSMETER PROOF
const GlossmeterProof = () => (
  <SectionWrapper>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div>
        <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">The Proof</p>
        <h2 className="font-display font-light text-h2 text-text-primary mb-6">
          We Measure What Others Just Promise
        </h2>
        <div className="space-y-4 text-text-secondary leading-relaxed">
          <p>
            A glossmeter measures reflective paint quality in Gloss Units (GU). Most Pune cars sit at 60–75 GU before a proper ceramic treatment. After a Carmica session, we bring that to 88–95 GU — and it&apos;s documented.
          </p>
          <p>
            If your score drops below 85 GU at any point during your plan year, you return to the studio and we restore it. Free. No questions.
          </p>
          <p className="font-medium text-text-primary">
            No other car care studio in Pune offers this.
          </p>
        </div>
      </div>

      {/* Before / After visual */}
      <div className="card p-8 md:p-10">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-text-secondary mb-8">Before → After</p>
        <div className="flex items-center gap-6 justify-center">
          <div className="text-center">
            <GlossNumber value={67} size="xl" className="opacity-50" />
            <p className="text-xs text-text-secondary mt-2 uppercase tracking-widest">Before</p>
            <p className="text-xs text-text-muted mt-1">Unprotected</p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <svg className="w-8 h-8 text-accent-gold/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
          <div className="text-center">
            <GlossNumber value={91} size="xl" />
            <p className="text-xs text-text-secondary mt-2 uppercase tracking-widest">After</p>
            <p className="text-xs text-accent-gold mt-1 font-mono">Guaranteed</p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gold-subtle">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success flex-shrink-0" />
            <p className="text-xs text-text-secondary">1-Year Gloss Guarantee: minimum 85 GU</p>
          </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
)

// SECTION 6 — STUDIO LOCATION
const StudioLocation = () => (
  <SectionWrapper className="bg-bg-surface">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <div>
        <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Our Location</p>
        <h2 className="font-display font-light text-h2 text-text-primary mb-6">
          Visit Our Studio in {STUDIO_NEIGHBORHOOD}
        </h2>
        <p className="text-text-secondary leading-relaxed mb-5">
          Our studio is in {STUDIO_CITY_LINE} — easily accessible from Koregaon Park, Viman Nagar, Kharadi, Hadapsar, Magarpatta, and Camp.
        </p>
        <p className="text-text-secondary leading-relaxed mb-8">
          Don&apos;t want to drive in? We offer complimentary pickup and drop for all coating, polish, and sanitisation sessions. Bi-monthly wash visits are self drop-off.
        </p>

        <div className="space-y-3 mb-8">
          {[
            ['Koregaon Park', 'koregaon-park', '5 min'],
            ['Viman Nagar', 'viman-nagar', '8 min'],
            ['Kharadi', 'kharadi', '10 min'],
            ['Wagholi', 'wagholi', '15 min'],
            ['Magarpatta', 'magarpatta', '12 min'],
            ['Hadapsar', 'hadapsar', '15 min'],
          ].map(([area, slug, time]) => (
            <Link key={area} to={`/areas/${slug}`} className="flex items-center justify-between border-b border-gold-subtle pb-2 hover:border-accent-gold/50 transition">
              <span className="text-sm text-text-secondary hover:text-accent-gold transition">{area}</span>
              <span className="font-mono text-xs text-accent-gold">{time}</span>
            </Link>
          ))}
        </div>

        <p className="text-sm text-text-secondary mb-6">
          <span className="text-text-primary font-medium">Studio Hours:</span> {STUDIO_HOURS_LABEL}
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <WABtn
            label="Get Directions / Book"
            message={`Hi, I'd like to visit the ${BRAND_NAME_SHORT} studio. Please share directions.`}
          />
        </div>
      </div>

      {/* Map embed placeholder */}
      <div className="card p-0 overflow-hidden h-72 lg:h-full min-h-[300px] flex items-center justify-center bg-bg-elevated">
        <div className="text-center p-8">
          <svg className="w-12 h-12 text-accent-gold/30 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p className="text-sm text-text-secondary mb-1">{STUDIO_CITY_LINE}</p>
          <p className="text-xs text-text-muted">{POSTAL_CODE}</p>
          <a
            href={googleMapsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs text-accent-gold hover:underline"
          >
            Open in Google Maps →
          </a>
        </div>
      </div>
    </div>
  </SectionWrapper>
)

// SECTION 6.5 — SERVICE IN YOUR AREA
const ServiceAreaLinks = () => (
  <SectionWrapper className="bg-bg-surface">
    <div className="text-center mb-14">
      <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Services Nearby</p>
      <h2 className="font-display font-light text-h2 text-text-primary mb-6">
        Ceramic Coating & PPF in Your Area
      </h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
      {[
        { label: 'Auto Detailing in Kharadi, Pune', href: '/lp/ceramic-coating-kharadi-pune' },
        { label: 'PPF Installation in Ghorpadi, Pune', href: '/lp/car-ppf-ghorpadi-pune' },
        { label: 'PPF in Koregaon Park', href: '/lp/ppf-koregaon-park-pune' },
        { label: 'Ceramic Coating in Kalyani Nagar', href: '/lp/ceramic-coating-kalyani-nagar-pune' },
        { label: 'Car Detailing in Viman Nagar', href: '/lp/car-detailing-viman-nagar-pune' },
        { label: 'Ceramic Coating in Wagholi', href: '/lp/ceramic-coating-wagholi-pune' },
      ].map((item) => (
        <Link
          key={item.href}
          to={item.href}
          className="group p-4 rounded-[4px] border border-gold-subtle hover:border-accent-gold/60 hover:bg-bg-elevated transition flex items-center gap-3"
        >
          <span className="text-accent-gold group-hover:translate-x-1 transition">→</span>
          <span className="text-sm text-text-secondary group-hover:text-accent-gold transition">{item.label}</span>
        </Link>
      ))}
    </div>
  </SectionWrapper>
)

// SECTION 7 — TESTIMONIALS
const Testimonials = () => (
  <SectionWrapper>
    <div className="text-center mb-14">
      <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Testimonials</p>
      <h2 className="font-display font-light text-h2 text-text-primary">
        What Pune Car Owners Are Saying
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map((t) => (
        <Card key={t.id} className="p-8 flex flex-col gap-5">
          <div className="flex gap-3 items-center">
            <div className="text-center">
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <GlossNumber value={t.beforeGU} size="sm" className="opacity-40" />
                <span className="text-text-muted">→</span>
                <GlossNumber value={t.afterGU} size="sm" />
              </div>
            </div>
          </div>
          <blockquote className="text-sm text-text-secondary leading-relaxed italic flex-1">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <footer>
            <p className="text-sm font-medium text-text-primary">{t.name}</p>
            <p className="text-xs text-text-secondary mt-0.5">{t.car} · {t.area}</p>
          </footer>
        </Card>
      ))}
    </div>
  </SectionWrapper>
)

// SECTION 8 — FINAL CTA
const FinalCTA = () => (
  <SectionWrapper className="bg-bg-surface">
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="font-display font-light text-h2 text-text-primary mb-6">
        Start With a Free Gloss Reading
      </h2>
      <p className="text-text-secondary leading-relaxed mb-10">
        Come to the studio or let us pick up your car — we&apos;ll run a glossmeter reading, show you where your paint stands today, and walk you through what {BRAND_NAME_SHORT} can do. No commitment.
      </p>
      <WABtn
        label="Book Free Gloss Check →"
        message="Hi, I'd like to book a free gloss check. No obligation."
        className="text-base px-8 py-4"
      />
    </div>
  </SectionWrapper>
)

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: BUSINESS_NAME,
  description: "Pune's first gloss-guaranteed car care studio. Ceramic coating, machine polish and annual maintenance plans with a documented 1-year gloss guarantee.",
  url: SITE_URL,
  telephone: PHONE_E164,
  email: SALE_EMAIL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: ADDRESS_SCHEMA.streetAddress,
    addressLocality: ADDRESS_SCHEMA.addressLocality,
    addressRegion: ADDRESS_SCHEMA.addressRegion,
    postalCode: ADDRESS_SCHEMA.postalCode,
    addressCountry: ADDRESS_SCHEMA.addressCountry,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  priceRange: '₹₹₹',
}

const Home = () => {
  return (
    <>
      <SEOHead
        title={`${BRAND_NAME_SHORT} Auto Detail — Ceramic Coating, PPF & Paint Correction | Pune`}
        description={`Carmica Auto Detail — Pune's premium auto detailing studio. Ceramic coating, graphene coating, PPF & paint correction with glossmeter-verified results. Studio in ${STUDIO_CITY_LINE}. Book a free gloss check.`}
        canonical="/"
        keywords="carmica, carmica auto detail, ceramic coating pune, car detailing pune, PPF pune, graphene coating pune, auto detailing studio pune"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      </Helmet>
      <Hero />
      <Problem />
      <Pillars />
      <PlansSnapshot />
      <GlossmeterProof />
      <StudioLocation />
      <ServiceAreaLinks />
      <Testimonials />
      <FinalCTA />
    </>
  )
}

export default Home
