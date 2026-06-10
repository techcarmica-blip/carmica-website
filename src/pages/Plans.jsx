import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import SectionWrapper from '../components/ui/SectionWrapper'
import Card from '../components/ui/Card'
import { WhatsAppButton as WABtn } from '../components/ui/WhatsAppCTA'
import { plans, comparisonRows } from '../data/plans'
import { faqPricing, faqGuarantee, faqStudio } from '../data/faq'
import {
  SITE_URL,
  ADDRESS_FULL,
  STUDIO_CITY_LINE,
  STUDIO_NEIGHBORHOOD,
  STUDIO_HOURS_LABEL,
  BRAND_NAME_SHORT,
  telHref,
} from '../constants/site'

// ── FAQ schema ────────────────────────────────────────────────────────────────
const ALL_FAQ = [...faqPricing, ...faqGuarantee, ...faqStudio]

function FAQSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ALL_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>
}

// ── Comparison table check cell ───────────────────────────────────────────────
const CheckCell = ({ value }) => {
  if (value === true) return <span className="text-accent-gold font-mono text-sm">✓</span>
  if (value === false) return <span className="text-text-muted font-mono text-sm">—</span>
  return <span className="text-text-secondary text-sm">{value}</span>
}

// ── FAQ accordion ─────────────────────────────────────────────────────────────
function FAQAccordion({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="card">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-start justify-between gap-4 p-5 text-left"
          >
            <span className={`text-sm font-medium transition-colors ${open === i ? 'text-accent-gold' : 'text-text-primary'}`}>
              {item.q}
            </span>
            <span className={`text-accent-gold font-mono transition-transform duration-200 flex-shrink-0 mt-0.5 ${open === i ? 'rotate-45' : ''}`}>+</span>
          </button>
          {open === i && (
            <div className="px-5 pb-5">
              <p className="text-sm text-text-secondary leading-relaxed border-t border-gold-subtle pt-4">{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ── Testimonials data ─────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote: 'Brought my Creta in sceptical about the glossmeter claim. Watched them measure 64 GU before. Picked it up two days later at 93 GU. Six months in, it\'s still reading 87. Nothing else I\'ve tried has held this long.',
    name: 'Amit S.',
    car: 'Hyundai Creta',
    area: 'Koregaon Park',
    plan: plans[0].name,
    before: 64,
    after: 93,
  },
  {
    quote: 'My XUV700 was getting swirl marks from every wash. After Carmica\'s machine polish and coating, the paint looks like glass. The glossmeter proof gave me confidence the result was real — not just a sales pitch.',
    name: 'Priya M.',
    car: 'Mahindra XUV700',
    area: 'Viman Nagar',
    plan: plans[0].name,
    before: 68,
    after: 91,
  },
  {
    quote: 'The pickup and drop is a game changer. They collected my 3 Series on a Tuesday morning and returned it Wednesday evening. The paint looked better than when I drove it off the showroom floor. Priority scheduling means I\'ve never waited more than a day.',
    name: 'Rohan K.',
    car: 'BMW 3 Series',
    area: 'Kharadi',
    plan: plans[1].name,
    before: 72,
    after: 95,
  },
]

const COVERAGE_AREAS = [
  'New Kalyani Nagar', 'Kalyani Nagar', 'Koregaon Park', 'Viman Nagar',
  'Kharadi', 'Wagholi', 'Magarpatta', 'Hadapsar', 'Camp', 'Shivaji Nagar', 'Bund Garden',
]

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Plans() {
  return (
    <>
      <Helmet>
        <title>{BRAND_NAME_SHORT} Signature Plans — Annual Car Care Pricing | Pune Studio</title>
        <meta
          name="description"
          content={`Compare ${plans[0].name} (₹14,999/yr) and ${plans[1].name} (₹20,000/yr). Annual ceramic coating, glossmeter-verified maintenance, and 1-year gloss guarantee. ${STUDIO_CITY_LINE}.`}
        />
        <meta
          name="keywords"
          content="car care plan pune, ceramic coating subscription pune, annual car detailing plan pune, car detailing package pune price, car maintenance plan pune"
        />
        <link rel="canonical" href={`${SITE_URL}/plans`} />
      </Helmet>
      <FAQSchema />

      {/* ── Hero ── */}
      <SectionWrapper className="bg-bg-surface" tight>
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Annual Plans</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            The Signature Plans
          </h1>
          <p className="text-text-secondary leading-relaxed">
            Two tiers. One standard: your car's gloss score documented, maintained, and guaranteed for 12 months.
            Both plans are serviced at our <Link to="/studio" className="text-accent-gold/80 hover:text-accent-gold transition-colors underline underline-offset-2">{STUDIO_NEIGHBORHOOD} studio</Link>. Complimentary pickup and drop included for all main coating sessions and top-up visits.
          </p>
        </div>
      </SectionWrapper>

      {/* ── Comparison table — high on page ── */}
      <SectionWrapper className="bg-bg-primary">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary text-center mb-3">
            Plan Comparison
          </h2>
          <p className="text-center text-text-muted text-sm mb-10 font-mono">Side-by-side breakdown of both plans</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gold-subtle">
                  <th className="text-left py-4 pr-4 text-text-secondary font-normal w-1/2"></th>
                  <th className="text-center py-4 px-4 font-display font-semibold text-text-primary">{plans[0].name}</th>
                  <th className="text-center py-4 pl-4 font-display font-semibold text-accent-gold">{plans[1].name}</th>
                </tr>
                <tr className="border-b border-gold-subtle">
                  <td className="py-3 pr-4 text-text-muted font-mono text-xs uppercase tracking-widest">Price</td>
                  <td className="py-3 px-4 text-center">
                    <span className="font-display text-xl text-text-primary">₹14,999</span>
                    <span className="text-text-muted text-xs block">+ GST / year</span>
                  </td>
                  <td className="py-3 pl-4 text-center">
                    <span className="font-display text-xl text-accent-gold">₹20,000</span>
                    <span className="text-text-muted text-xs block">+ GST / year</span>
                  </td>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.slice(1).map((row, i) => (
                  <tr key={i} className="border-b border-gold-subtle last:border-0">
                    <td className="py-4 pr-4 text-text-secondary">{row.label}</td>
                    <td className="py-4 px-4 text-center"><CheckCell value={row.shield} /></td>
                    <td className="py-4 pl-4 text-center"><CheckCell value={row.elite} /></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-gold-subtle">
                  <td className="py-4 pr-4" />
                  <td className="py-4 px-4 text-center">
                    <WABtn
                      label={`Book ${plans[0].name}`}
                      message={`Hi, I'd like to book ${plans[0].name} (₹14,999 + GST).`}
                      variant="secondary"
                      className="text-xs"
                    />
                  </td>
                  <td className="py-4 pl-4 text-center">
                    <WABtn
                      label={`Book ${plans[1].name}`}
                      message={`Hi, I'd like to book ${plans[1].name} (₹20,000 + GST).`}
                      variant="primary"
                      className="text-xs"
                    />
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Plan cards ── */}
      <SectionWrapper className="bg-bg-surface">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`p-8 relative flex flex-col gap-6 ${plan.featured ? 'ring-1 ring-accent-gold/40' : ''}`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-gold text-bg-primary text-xs font-medium uppercase tracking-widest px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <div>
                <h2 className="font-display font-semibold text-3xl text-text-primary mb-2">{plan.name}</h2>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-mono text-4xl font-semibold text-accent-gold">{plan.price}</span>
                  <span className="text-sm text-text-secondary">{plan.priceNote}</span>
                </div>
                <p className="font-mono text-xs text-text-muted mb-3">
                  {plan.id === 'shield'
                    ? `₹14,999 + ₹2,700 GST = ₹17,699 total`
                    : `₹20,000 + ₹3,600 GST = ₹23,600 total`}
                </p>
                <p className="text-sm text-text-secondary">{plan.tagline}</p>
              </div>
              <ul className="space-y-3 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-accent-gold mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-sm text-text-secondary">
                      {f.label}
                      {f.detail && <span className="text-text-muted"> — {f.detail}</span>}
                    </span>
                  </li>
                ))}
              </ul>
              <div>
                <p className="text-xs text-text-muted mb-4">Best for: {plan.bestFor}</p>
                <WABtn
                  label={`Book ${plan.name} on WhatsApp`}
                  message={`Hi, I'd like to book the ${plan.name} plan (${plan.price} + GST).`}
                  variant={plan.featured ? 'primary' : 'secondary'}
                  className="w-full justify-center"
                />
              </div>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* ── Glossmeter guarantee ── */}
      <SectionWrapper className="bg-bg-primary">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-3">The Guarantee</p>
            <h2 className="font-display font-light text-h2 text-text-primary">
              Why the Guarantee Means Something
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Most car care services offer no guarantee on their work. You pay, they polish, they leave — and 6 months later you have no way of knowing whether the coating held.
              </p>
              <p>
                Carmica's guarantee is built on measurement. Before every{' '}
                <Link to="/how-it-works" className="text-accent-gold/80 hover:text-accent-gold transition-colors underline underline-offset-2">coating session</Link>,
                we take a glossmeter reading of your paint — the same calibrated tool used in automotive manufacturing. After the session, we take another. You see both numbers. We document both numbers.
              </p>
              <p>
                Your 85 GU minimum is a contractual standard, not a claim. If your car's gloss score drops below it at any point during your plan year, you return to the studio and we restore it at zero cost.
              </p>
            </div>
            <div className="card p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted mb-5 text-center">Gloss Reading</p>
              <div className="flex items-end justify-between gap-4 mb-4">
                <div>
                  <p className="font-mono text-[9px] text-text-muted uppercase tracking-widest mb-1">Before</p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono text-4xl font-semibold leading-none" style={{ color: '#555' }}>67</span>
                    <span className="font-mono text-sm" style={{ color: '#444' }}>GU</span>
                  </div>
                </div>
                <svg className="w-8 h-4 flex-shrink-0 mb-2" viewBox="0 0 32 16" fill="none">
                  <path d="M2 8 L26 8 M22 3 L28 8 L22 13" stroke="rgba(201,168,76,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div className="text-right">
                  <p className="font-mono text-[9px] text-accent-gold/60 uppercase tracking-widest mb-1">After</p>
                  <div className="flex items-baseline gap-1 justify-end">
                    <span className="font-mono text-5xl font-semibold text-accent-gold leading-none">91</span>
                    <span className="font-mono text-base text-accent-gold/70">GU</span>
                  </div>
                </div>
              </div>
              <div className="h-1 rounded-full overflow-hidden mb-3" style={{ background: '#1e1e1e' }}>
                <div className="h-full rounded-full" style={{ width: '91%', background: 'linear-gradient(to right, rgba(201,168,76,0.4), #C9A84C)' }} />
              </div>
              <div className="flex items-center justify-between px-3 py-2 rounded-[4px]" style={{ background: 'rgba(42,107,74,0.15)', border: '1px solid rgba(42,107,74,0.3)' }}>
                <span className="text-xs text-text-secondary">Both plans guaranteed</span>
                <span className="font-mono text-xs font-semibold" style={{ color: '#4ade80' }}>≥ 85 GU</span>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Session breakdown ── */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary mb-10 text-center">
            Inside Every Carmica Session
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-7">
              <div className="mb-3">
                <span className="font-mono text-xs text-accent-gold uppercase tracking-widest">24x / year</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">Wash / Top-Up Visit</h3>
              <ul className="space-y-2 text-sm text-text-secondary mb-4">
                {['Ceramic-safe shampoo pre-rinse', 'Two-bucket hand wash', 'Wheel and rim clean', 'Window exterior', 'Microfiber dry', 'Quick interior dust wipe'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent-gold/50 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs font-mono text-text-muted">Duration: 45–60 minutes</p>
            </Card>

            <Card className="p-7">
              <div className="mb-3">
                <span className="font-mono text-xs text-accent-gold uppercase tracking-widest">2x / year</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">Coating + Polish Session</h3>
              <ul className="space-y-2 text-sm text-text-secondary mb-4">
                {['Clay bar decontamination', 'Machine polish — swirl + scratch removal', 'SiO2 ceramic coating — panel by panel', 'Cure time respected', 'Interior deep clean', 'Pre + post glossmeter reading and report'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent-gold/50 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs font-mono text-text-muted">Duration: Full studio day</p>
            </Card>

            <Card className="p-7">
              <div className="mb-3">
                <span className="font-mono text-xs text-accent-gold uppercase tracking-widest">2–3x / year</span>
              </div>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-3">Deep Interior + Exterior Clean</h3>
              <ul className="space-y-2 text-sm text-text-secondary mb-4">
                {['Full vacuum — seats, boot, floor mats', 'Dashboard and console per material', 'Leather or fabric seat cleaning', 'Air vent clean', 'Interior glass', 'Full exterior decontamination'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent-gold/50 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs font-mono text-text-muted">Duration: 3–4 hours</p>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Pickup & Drop + Coverage ── */}
      <SectionWrapper className="bg-bg-primary">
        <div className="max-w-3xl mx-auto">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-3">Logistics</p>
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            We Handle the Logistics
          </h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            Both plans include complimentary{' '}
            <Link to="/studio#pickup" className="text-accent-gold/80 hover:text-accent-gold transition-colors underline underline-offset-2">
              pickup and drop
            </Link>{' '}
            for all main coating sessions and top-up wash visits. We operate across East and Central Pune — if you're in our coverage area, you don't need to arrange anything.
          </p>
          <p className="text-text-secondary leading-relaxed mb-8">
            Your car is collected at a time that suits you, serviced at the studio, and returned same day or next morning depending on the service. Bi-monthly ceramic wash visits require self drop-off — they're 45–60 minutes and you're welcome to wait.
          </p>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-text-muted mb-3">Coverage Areas</p>
            <div className="flex flex-wrap gap-2">
              {COVERAGE_AREAS.map((area) => (
                <span
                  key={area}
                  className="font-mono text-[11px] px-3 py-1.5 rounded-full border border-border text-text-secondary"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── Testimonials ── */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-3">Results</p>
            <h2 className="font-display font-light text-h2 text-text-primary">
              Documented Results From Pune Car Owners
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card p-6 flex flex-col">
                <blockquote className="text-sm text-text-secondary leading-relaxed italic flex-1 mb-5">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="border-t border-border pt-4">
                  <p className="text-text-primary text-sm font-medium">{t.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mt-0.5">
                    {t.car} · {t.area}
                  </p>
                  <p className="font-mono text-[10px] text-accent-gold/50 mt-0.5">{t.plan} Plan</p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="font-mono text-sm" style={{ color: '#555' }}>{t.before} GU</span>
                    <svg className="w-6 h-3 flex-shrink-0" viewBox="0 0 24 12" fill="none">
                      <path d="M2 6 L19 6 M16 2 L21 6 L16 10" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="font-mono text-sm text-accent-gold font-semibold">{t.after} GU</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Studio callout ── */}
      <SectionWrapper className="bg-bg-primary">
        <div className="max-w-3xl mx-auto">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-3">The Studio</p>
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Every Session. One Studio.{' '}
            <Link to="/studio" className="text-accent-gold/80 hover:text-accent-gold transition-colors">
              {STUDIO_NEIGHBORHOOD}.
            </Link>
          </h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            Both plans are serviced exclusively at our {STUDIO_NEIGHBORHOOD} studio — a controlled environment built for precision car care. Professional detailing lamps, regulated conditions for ceramic curing, and calibrated glossmeter equipment.
          </p>
          <p className="text-text-secondary leading-relaxed mb-6">Not a parking lot. Not a mobile van.</p>
          <div className="font-mono text-xs text-text-muted space-y-1.5">
            <p>Studio Address: {ADDRESS_FULL}</p>
            <p>Hours: {STUDIO_HOURS_LABEL}</p>
            <p>Pickup & Drop: East and Central Pune — both plans</p>
          </div>
        </div>
      </SectionWrapper>

      {/* ── FAQ ── */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary text-center mb-10">
            Questions About the Plans
          </h2>
          <FAQAccordion items={ALL_FAQ} />
          <div className="text-center mt-10">
            <p className="text-text-secondary mb-4 text-sm">Still have questions?</p>
            <WABtn
              label="WhatsApp Us →"
              message={`Hi, I have a question about ${BRAND_NAME_SHORT}'s plans.`}
              variant="secondary"
            />
          </div>
        </div>
      </SectionWrapper>

      {/* ── Bottom CTA ── */}
      <SectionWrapper className="bg-bg-primary">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Not Sure Which Plan?</p>
          <h2 className="font-display font-light text-h2 text-text-primary mb-4">
            Start Here.
          </h2>
          <p className="text-text-secondary leading-relaxed mb-8">
            Book a free{' '}
            <Link to="/how-it-works" className="text-accent-gold/80 hover:text-accent-gold transition-colors underline underline-offset-2">
              glossmeter reading
            </Link>{' '}
            at the studio. We'll measure your car's current gloss score, walk you through what each plan delivers for your specific car, and let you decide without any pressure. Walk-ins welcome during studio hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <WABtn
              label="WhatsApp Us to Book a Free Gloss Check"
              message="Hi, I'd like to book a free gloss check and find out which plan suits my car."
              variant="primary"
            />
            <a
              href={telHref()}
              className="btn-secondary sm:hidden text-center"
            >
              Call Us
            </a>
          </div>
          <p className="font-mono text-xs text-text-muted mt-5">
            Or visit us directly at the studio in {STUDIO_NEIGHBORHOOD} — walk-ins welcome during studio hours.
          </p>
        </div>
      </SectionWrapper>

      {/* Location Pages - Internal Links */}
      <SectionWrapper className="bg-bg-surface">
        <div className="text-center mb-10">
          <h3 className="font-display font-semibold text-lg text-text-primary mb-6">
            Service Pages for Your Area
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto text-sm">
          {[
            { label: 'Ceramic Coating in Kharadi', href: '/lp/ceramic-coating-kharadi-pune' },
            { label: 'PPF in Koregaon Park', href: '/lp/ppf-koregaon-park-pune' },
            { label: 'Ceramic Coating in Kalyani Nagar', href: '/lp/ceramic-coating-kalyani-nagar-pune' },
            { label: 'Car Detailing in Viman Nagar', href: '/lp/car-detailing-viman-nagar-pune' },
          ].map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="p-3 rounded border border-gold-subtle hover:border-accent-gold/60 hover:bg-bg-elevated transition text-text-secondary hover:text-accent-gold"
            >
              {item.label} →
            </Link>
          ))}
        </div>
      </SectionWrapper>
    </>
  )
}
