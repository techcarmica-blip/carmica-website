import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  BUSINESS_NAME,
  ADDRESS_FULL,
  ADDRESS_LINE,
  STUDIO_HOURS_LABEL,
  PLAN_BASIC_NAME,
  PLAN_PRO_NAME,
  whatsappUrl,
  telHref,
} from '../../constants/site'

const BOOK_MSG = 'Hi, I want to know more about Signature Black'
const GLOSS_MSG = 'Hi, I want to book a free gloss check for Signature Black'

function WhatsAppBtn({ message, label, className = '' }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary gap-2 ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
      {label}
    </a>
  )
}

function CallBtn({ className = '' }) {
  return (
    <a href={telHref()} className={`btn-secondary gap-2 ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.89 9.11 19.79 19.79 0 01.82 4.48 2 2 0 012.81 2.3h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.94a16 16 0 006.29 6.29l1.01-1.15a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
      Call Us
    </a>
  )
}

function GlossVisual() {
  return (
    <div className="card p-6 md:p-8 max-w-sm mx-auto">
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted mb-5 text-center">
        Gloss Reading
      </p>
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <p className="font-mono text-[9px] text-text-muted uppercase tracking-widest mb-1">Before</p>
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-4xl font-semibold leading-none" style={{ color: '#555' }}>67</span>
            <span className="font-mono text-sm" style={{ color: '#444' }}>GU</span>
          </div>
          <p className="font-mono text-[9px] text-text-muted mt-1">Unprotected</p>
        </div>
        <svg className="w-10 h-5 flex-shrink-0 mb-3" viewBox="0 0 40 20" fill="none">
          <path d="M2 10 L34 10 M30 4 L37 10 L30 16" stroke="rgba(201,168,76,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <div className="text-right">
          <p className="font-mono text-[9px] text-accent-gold/70 uppercase tracking-widest mb-1">After</p>
          <div className="flex items-baseline gap-1 justify-end">
            <span className="font-mono text-5xl font-semibold text-accent-gold leading-none">91</span>
            <span className="font-mono text-base text-accent-gold/70">GU</span>
          </div>
          <p className="font-mono text-[9px] text-accent-gold/60 mt-1">Guaranteed</p>
        </div>
      </div>
      <div className="h-1 rounded-full overflow-hidden mb-4" style={{ background: '#1e1e1e' }}>
        <div className="h-full rounded-full" style={{ width: '91%', background: 'linear-gradient(to right, rgba(201,168,76,0.4), #C9A84C)' }} />
      </div>
      <div className="flex items-center justify-between px-3 py-2 rounded-[4px]" style={{ background: 'rgba(42,107,74,0.15)', border: '1px solid rgba(42,107,74,0.3)' }}>
        <span className="text-xs text-text-secondary">1-Year Gloss Guarantee</span>
        <span className="font-mono text-xs font-semibold" style={{ color: '#4ade80' }}>≥ 85 GU</span>
      </div>
    </div>
  )
}

const SIGNATURE_INCLUSIONS = [
  { icon: '🛡️', label: '2 Full Ceramic Coating + Machine Polish Sessions', detail: 'Clay bar decontamination, SiO2 coating applied panel by panel, machine polish. Full studio session. Pickup and drop included.' },
  { icon: '🚿', label: '24 Ceramic-Safe Shampoo Washes', detail: 'Twice monthly. Ceramic-safe products, two-bucket hand wash, microfiber finish. Nothing that degrades your coating.' },
  { icon: '🔍', label: 'Glossmeter Reading — Every Major Session', detail: 'Documented before and after. Your gloss score on record for the full year.' },
  { icon: '📋', label: '1-Year Gloss Guarantee — 85 GU Minimum', detail: 'Score drops below 85 GU at any point — we restore it free.' },
  { icon: '🚗', label: 'Complimentary Pickup & Drop', detail: 'All main and top-up sessions, Pune-wide.' },
]

const BLACK_EXCLUSIVES = [
  {
    icon: '➕',
    label: '3 Deep Interior + Exterior Cleaning Sessions',
    detail: 'One additional deep clean vs Signature. Interior fully detailed — vacuum, leather/fabric treatment, dashboard, vents, door jambs, glass. Exterior decontamination.',
  },
  {
    icon: '⚡',
    label: 'Priority Scheduling — Guaranteed Slot Within 48 Hours',
    detail: 'No waiting for the next available date. Signature Black members get a confirmed studio slot within 48 hours of any service request.',
  },
]

const WHO_FOR = [
  {
    heading: 'Your car is worth ₹20L+',
    body: 'Premium SUVs, luxury sedans, enthusiast cars. Paint correction and coating quality matters more at this level — and so does who\'s doing it.',
  },
  {
    heading: 'You want zero friction',
    body: 'Priority scheduling, pickup and drop, a studio that handles everything. Signature Black is for owners who don\'t want to manage the details.',
  },
  {
    heading: 'You want proof, not promises',
    body: 'The glossmeter reading before and after every session means you\'re not taking anyone\'s word for it. The number is documented. The guarantee is in writing.',
  },
]

const STEPS = [
  {
    n: '01',
    title: 'Free Gloss Check + Onboarding',
    body: 'We pick up your car or you bring it in. Glossmeter baseline taken. First session scheduled immediately — within 48 hours.',
  },
  {
    n: '02',
    title: 'First Studio Session',
    body: 'Full clay bar, machine polish, SiO2 ceramic coating. Pre and post gloss reading. Your year-long guarantee activates from this session.',
  },
  {
    n: '03',
    title: 'Ongoing Washes + Priority Access',
    body: 'Twice-monthly ceramic shampoo washes. Any additional session needed? 48-hour guaranteed slot — no back-and-forth.',
  },
  {
    n: '04',
    title: '3 Deep Cleans Across the Year',
    body: 'One additional interior + exterior deep clean vs Signature. Scheduled at 4-month intervals or on your request.',
  },
  {
    n: '05',
    title: '12-Month Guarantee + Renewal',
    body: 'Guaranteed 85 GU minimum, documented throughout. At year end, renewal offer with priority pricing.',
  },
]

const TESTIMONIALS = [
  {
    quote: 'The pickup and drop is a game changer. They collected my 3 Series on a Tuesday morning and returned it Wednesday evening. The paint looked better than when I drove it off the showroom floor.',
    name: 'Rohan K.',
    car: 'BMW 3 Series',
    area: 'Kharadi',
    before: 72,
    after: 95,
  },
  {
    quote: 'I\'ve had one-time coatings done 3 times in the last 4 years. Each time, 6 months later I\'m back to square one. Signature Black\'s annual system is the first time the result has actually held. The 3-month check reading was 89 GU.',
    name: 'Vikram S.',
    car: 'Mahindra Thar',
    area: 'Kalyani Nagar',
    before: 69,
    after: 93,
  },
]

export default function SignatureBlackLanding() {
  return (
    <>
      <Helmet>
        <title>{PLAN_PRO_NAME} — Elite Annual Car Care | Pune</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-bg-primary text-text-primary pb-20 md:pb-0">

        {/* ── Trust bar ── */}
        <div className="w-full border-b border-border" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {[
              '📍 ' + ADDRESS_LINE,
              'Priority Scheduling',
              'Glossmeter Verified',
              '1-Year Guarantee',
            ].map((item) => (
              <span key={item} className="font-mono text-[11px] text-text-muted">{item}</span>
            ))}
          </div>
        </div>

        {/* ── Logo header ── */}
        <div className="border-b border-border py-4 text-center">
          <span className="font-display font-semibold text-2xl text-text-primary tracking-tight">{BUSINESS_NAME}</span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-gold ml-2 mb-0.5" aria-hidden="true" />
        </div>

        {/* ── Hero ── */}
        <div className="max-w-3xl mx-auto px-4 py-14 md:py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent-gold mb-5">
            {BUSINESS_NAME}'s Elite Tier
          </p>
          <h1 className="font-display text-hero text-text-primary mb-5 leading-tight">
            For Cars That Demand<br className="hidden sm:block" /> More Than a One-Time Detail.
          </h1>
          <p className="font-display text-xl md:text-2xl text-text-secondary italic mb-3">
            {PLAN_PRO_NAME} is {BUSINESS_NAME}'s highest-tier annual plan — more sessions, priority access, and the same guaranteed gloss.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6 mt-8">
            <WhatsAppBtn message={BOOK_MSG} label="WhatsApp Us to Book" />
            <CallBtn />
          </div>
          <ul className="flex flex-col items-center gap-1.5">
            {[
              'Priority slots guaranteed within 48 hours',
              'Complimentary pickup & drop — every main session & top-up',
              'Free gloss check to start — no commitment',
            ].map((line) => (
              <li key={line} className="font-mono text-[11px] text-text-muted">{line}</li>
            ))}
          </ul>
        </div>

        {/* ── What sets it apart ── */}
        <div className="border-t border-border" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto px-4 py-14">
            <div className="text-center mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-gold mb-3">{PLAN_PRO_NAME}</p>
              <div className="flex items-baseline gap-2 justify-center mb-1">
                <span className="font-display text-4xl text-text-primary">₹20,000</span>
                <span className="text-text-secondary">+ GST / year</span>
              </div>
              <p className="font-mono text-xs text-text-muted">For owners who don't want to think about their car's condition — because {BUSINESS_NAME} handles it completely.</p>
            </div>

            {/* Black exclusives */}
            <div className="mb-8">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-gold mb-4">Signature Black Exclusives</p>
              <div className="space-y-4">
                {BLACK_EXCLUSIVES.map((item) => (
                  <div key={item.label} className="flex gap-4 p-5 rounded-[4px] border border-accent-gold/25" style={{ background: 'rgba(201,168,76,0.04)' }}>
                    <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <p className="font-medium text-text-primary mb-1">{item.label}</p>
                      <p className="text-sm text-text-secondary leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Signature base inclusions */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted mb-4">Everything in Signature, Plus</p>
              <div className="space-y-3">
                {SIGNATURE_INCLUSIONS.map((item) => (
                  <div key={item.label} className="flex gap-4 card p-4">
                    <span className="text-lg flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <p className="font-medium text-text-primary text-sm mb-0.5">{item.label}</p>
                      <p className="text-sm text-text-secondary leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
              <WhatsAppBtn message={BOOK_MSG} label="WhatsApp to Book Signature Black" />
              <CallBtn />
            </div>
          </div>
        </div>

        {/* ── Glossmeter guarantee ── */}
        <div className="border-t border-border">
          <div className="max-w-3xl mx-auto px-4 py-14">
            <div className="text-center mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-gold mb-3">The Guarantee</p>
              <h2 className="font-display text-h2 text-text-primary">The Number Doesn't Lie.</h2>
            </div>
            <GlossVisual />
            <div className="mt-8 max-w-xl mx-auto space-y-3 text-center">
              <p className="text-text-secondary leading-relaxed">Every Signature Black plan begins with a glossmeter baseline reading. Every major session is verified with a pre and post measurement. Your gloss score is documented across 12 months.</p>
              <p className="text-text-secondary leading-relaxed font-medium">If it drops below 85 GU — you return, we restore it. No charge. This is the {BUSINESS_NAME} standard. No other studio in Pune offers it.</p>
            </div>
          </div>
        </div>

        {/* ── Who it's for ── */}
        <div className="border-t border-border" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto px-4 py-14">
            <div className="text-center mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted mb-3">Is This You?</p>
              <h2 className="font-display text-h2 text-text-primary">Who Signature Black Is For</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {WHO_FOR.map((item) => (
                <div key={item.heading} className="card p-6">
                  <h3 className="font-display text-h3 text-text-primary mb-3">{item.heading}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── How it works ── */}
        <div className="border-t border-border">
          <div className="max-w-2xl mx-auto px-4 py-14">
            <div className="text-center mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted mb-3">The Process</p>
              <h2 className="font-display text-h2 text-text-primary">How Signature Black Works</h2>
            </div>
            <div className="space-y-0">
              {STEPS.map((step, i) => (
                <div key={step.n} className="flex gap-5 relative">
                  {i < STEPS.length - 1 && (
                    <div className="absolute left-[21px] top-[52px] w-px h-[calc(100%-32px)] bg-border" />
                  )}
                  <div className="flex-shrink-0 w-10 h-10 rounded-full border border-accent-gold/30 flex items-center justify-center z-10 bg-bg-primary">
                    <span className="font-mono text-xs text-accent-gold">{step.n}</span>
                  </div>
                  <div className="pb-9">
                    <h3 className="font-display text-h3 text-text-primary mb-1">{step.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Testimonials ── */}
        <div className="border-t border-border" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto px-4 py-14">
            <h2 className="font-display text-h2 text-text-primary text-center mb-10">
              Signature Black Members
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="card p-6">
                  <blockquote className="text-text-secondary leading-relaxed italic mb-5">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="border-t border-border pt-4">
                    <p className="text-text-primary text-sm font-medium">{t.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mt-0.5">{t.car} · {t.area}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="font-mono text-sm" style={{ color: '#555' }}>{t.before} GU</span>
                      <svg className="w-6 h-3" viewBox="0 0 24 12" fill="none">
                        <path d="M2 6 L19 6 M16 2 L21 6 L16 10" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className="font-mono text-sm text-accent-gold font-semibold">{t.after} GU</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Studio callout ── */}
        <div className="border-t border-border">
          <div className="max-w-2xl mx-auto px-4 py-12 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted mb-3">The Studio</p>
            <h2 className="font-display text-h2 text-text-primary mb-5">Controlled Environment. Professional Equipment.</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Every Signature Black session is performed at our studio — {ADDRESS_LINE} — not a parking lot, not a mobile van.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Professional detailing lamps for full paint correction visibility. Controlled temperature and humidity for proper ceramic curing. Calibrated glossmeter for every session. This is what a guaranteed result requires.
            </p>
            <div className="mt-6 font-mono text-xs text-text-muted space-y-1">
              <p>{ADDRESS_FULL}</p>
              <p>{STUDIO_HOURS_LABEL}</p>
            </div>
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="border-t border-border" style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.06) 0%, transparent 60%)' }}>
          <div className="max-w-2xl mx-auto px-4 py-14 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-gold mb-3">Signature Black — ₹20,000 + GST / Year</p>
            <h2 className="font-display text-h2 text-text-primary mb-3">
              Priority access. Three deep cleans.<br className="hidden sm:block" /> The full {BUSINESS_NAME} guarantee.
            </h2>
            <p className="text-text-secondary mb-8">Start with a free gloss check — we baseline your car and onboard you within 48 hours.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <WhatsAppBtn message={GLOSS_MSG} label="WhatsApp to Book Signature Black" className="text-base px-8 py-3.5" />
              <CallBtn />
            </div>
            {/* The only internal link allowed on this page */}
            <p className="font-mono text-[11px] text-text-muted">
              Interested in the standard plan instead?{' '}
              <Link to="/lp/signature" className="text-accent-gold/70 hover:text-accent-gold transition-colors underline underline-offset-2">
                Ask us about {PLAN_BASIC_NAME} at ₹14,999 + GST
              </Link>
            </p>
          </div>
        </div>

        {/* ── Minimal footer ── */}
        <div className="border-t border-border">
          <div className="max-w-3xl mx-auto px-4 py-6 text-center space-y-1">
            <p className="font-mono text-[11px] text-text-muted">Studio: {ADDRESS_FULL}</p>
            <p className="font-mono text-[11px] text-text-muted">Hours: {STUDIO_HOURS_LABEL}</p>
            <p className="font-mono text-[11px] text-text-muted">© {new Date().getFullYear()} {BUSINESS_NAME}</p>
          </div>
        </div>

        {/* ── Sticky mobile CTA bar ── */}
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-border" style={{ background: '#0d0d0d' }}>
          <div className="flex gap-2 p-3">
            <WhatsAppBtn message={BOOK_MSG} label="Book Signature Black" className="flex-1 justify-center" />
            <a href={telHref()} className="btn-secondary px-5 flex-shrink-0 flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.89 9.11 19.79 19.79 0 01.82 4.48 2 2 0 012.81 2.3h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.94a16 16 0 006.29 6.29l1.01-1.15a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              Call
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
