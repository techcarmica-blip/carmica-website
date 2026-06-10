import { Helmet } from 'react-helmet-async'
import SEOHead from '../../components/ui/SEOHead'
import SectionWrapper from '../../components/ui/SectionWrapper'
import Card from '../../components/ui/Card'
import { WhatsAppButton as WABtn } from '../../components/ui/WhatsAppCTA'
import { BRAND_NAME_SHORT, SITE_URL } from '../../constants/site'

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: `${SITE_URL}/services`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Paint Protection',
      item: `${SITE_URL}/services/paint-protection-pune`,
    },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Car Paint Protection in Pune',
  description: 'Professional car paint protection service. Compare ceramic coating vs PPF. We offer SiO2 ceramic coating with glossmeter verification and 1-year guarantee.',
  serviceType: 'Car Detailing',
  provider: {
    '@type': 'LocalBusiness',
    name: BRAND_NAME_SHORT,
    url: SITE_URL,
  },
  areaServed: {
    '@type': 'City',
    name: 'Pune',
  },
  priceRange: '₹₹₹',
}

const protectionTypes = [
  {
    type: 'Wax',
    duration: '1–3 months',
    protection: 'Minimal',
    verdict: 'Not a primary solution',
    recommended: false,
  },
  {
    type: 'Paint Sealant',
    duration: '4–6 months',
    protection: 'Moderate',
    verdict: 'Better than wax, still temporary',
    recommended: false,
  },
  {
    type: 'Ceramic Coating (SiO2)',
    duration: '12–24 months with maintenance',
    protection: 'Strong — hydrophobic, UV, gloss',
    verdict: `What ${BRAND_NAME_SHORT} uses and guarantees`,
    recommended: true,
  },
  {
    type: 'Paint Protection Film (PPF)',
    duration: '7–10 years',
    protection: 'Best for physical impact & stone chips',
    verdict: 'Premium option — ₹40,000–₹1,50,000',
    recommended: false,
  },
]

const PaintProtection = () => {
  return (
    <>
      <SEOHead
        title={`Car Paint Protection Pune — Ceramic Coating vs PPF | ${BRAND_NAME_SHORT} Studio`}
        description={`Understanding car paint protection in Pune. Ceramic coating vs PPF, what's right for your car, and how ${BRAND_NAME_SHORT}'s glossmeter-guaranteed annual plan works.`}
        canonical="/services/paint-protection-pune"
        keywords="car paint protection pune, ceramic coating vs ppf pune, paint protection film pune"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Service</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            Car Paint Protection in Pune — What Actually Works
          </h1>
          <p className="text-text-secondary leading-relaxed">
            Not all paint protection is equal. Understanding what each option does — and doesn&apos;t do — is the first step to making the right decision for your car.
          </p>
        </div>
      </SectionWrapper>

      {/* Types of Protection */}
      <SectionWrapper>
        <h2 className="font-display font-light text-h2 text-text-primary mb-10">
          Types of Paint Protection
        </h2>
        <div className="space-y-4">
          {protectionTypes.map((p) => (
            <Card
              key={p.type}
              className={`p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${p.recommended ? 'ring-1 ring-accent-gold/40' : ''}`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-text-primary">{p.type}</h3>
                  {p.recommended && (
                    <span className="text-xs font-mono text-bg-primary bg-accent-gold px-2 py-0.5 rounded-full">Recommended</span>
                  )}
                </div>
                <p className="text-sm text-text-secondary">{p.verdict}</p>
              </div>
              <div className="flex gap-6 text-right sm:text-right flex-shrink-0">
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-widest mb-0.5">Duration</p>
                  <p className={`text-sm font-mono ${p.recommended ? 'text-accent-gold' : 'text-text-secondary'}`}>{p.duration}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* Recommendations */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            What {BRAND_NAME_SHORT} Recommends
          </h2>
          <p className="text-text-secondary leading-relaxed mb-5">
            For the majority of Pune car owners, a properly maintained ceramic coating is the right solution. The critical word: <em className="text-text-primary not-italic font-medium">maintained</em>. A coating applied once and ignored is not protection. A coating serviced every 6 months, washed correctly every 2 weeks, and monitored with a glossmeter — that&apos;s protection.
          </p>
          <p className="text-text-secondary leading-relaxed mb-8">
            If you drive a car above ₹25L or regularly take highway routes with stone chip exposure, ask us about combining PPF on the front with a {BRAND_NAME_SHORT} ceramic plan for full coverage.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Card className="p-6">
              <p className="text-xs font-mono text-accent-gold uppercase tracking-widest mb-3">Most Pune cars</p>
              <h3 className="font-display font-semibold text-lg text-text-primary mb-2">Ceramic Coating Plan</h3>
              <p className="text-sm text-text-secondary">Annual ceramic plan with bi-monthly washes and glossmeter guarantee.</p>
            </Card>
            <Card className="p-6">
              <p className="text-xs font-mono text-accent-gold uppercase tracking-widest mb-3">Premium / Highway cars</p>
              <h3 className="font-display font-semibold text-lg text-text-primary mb-2">PPF + Ceramic Combo</h3>
              <p className="text-sm text-text-secondary">PPF on the front (hood, bumper, fenders) + full {BRAND_NAME_SHORT} ceramic plan. Ask us for a combined quote.</p>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Talk to Us About the Right Protection for Your Car
          </h2>
          <WABtn
            label="WhatsApp Us →"
            message="Hi, I'd like to discuss the right paint protection option for my car."
            className="text-base px-8 py-4"
          />
        </div>
      </SectionWrapper>
    </>
  )
}

export default PaintProtection
