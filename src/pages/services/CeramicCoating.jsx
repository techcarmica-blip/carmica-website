import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import SEOHead from '../../components/ui/SEOHead'
import SectionWrapper from '../../components/ui/SectionWrapper'
import Card from '../../components/ui/Card'
import GlossNumber from '../../components/ui/GlossNumber'
import { WhatsAppButton as WABtn } from '../../components/ui/WhatsAppCTA'
import { comparisonRows } from '../../data/plans'
import { BRAND_NAME_SHORT, BUSINESS_NAME, STUDIO_NEIGHBORHOOD, SITE_URL } from '../../constants/site'

const stages = [
  {
    number: '01',
    title: 'Paint Correction',
    body: 'Before any coating goes on, the paint must be correct. We perform a full clay bar decontamination to remove bonded contaminants, then machine polish to eliminate swirl marks, water spots, and light scratches. Coating a scratched surface locks in the defects — we don\'t do this.',
  },
  {
    number: '02',
    title: 'Controlled Studio Application',
    body: 'SiO2 ceramic coating is applied panel by panel inside our studio. Temperature and humidity are managed. Cure time is respected — no rushing, no shortcuts.',
  },
  {
    number: '03',
    title: 'Glossmeter Verification',
    body: 'Before coating: glossmeter reading taken and documented. After coating: second reading taken. Both shared with you. This is your proof of service.',
  },
  {
    number: '04',
    title: 'Ongoing Maintenance (included in annual plan)',
    body: 'Every 2 weeks, your car returns for a ceramic-safe shampoo wash. At month 6, a second full coating + polish session. No other service in Pune includes this.',
  },
  {
    number: '05',
    title: '1-Year Guarantee',
    body: 'Your gloss score is guaranteed above 85 GU for 12 months. If it drops — you return to the studio, we restore it, no charge.',
  },
]

const vsTable = [
  { feature: 'Lighting for paint correction', carmica: 'Professional detailing lamps', outdoor: 'Natural light (inconsistent)' },
  { feature: 'Temperature control', carmica: 'Yes', outdoor: 'No' },
  { feature: 'Coating cure conditions', carmica: 'Controlled', outdoor: 'Variable' },
  { feature: 'Glossmeter verification', carmica: 'Every session', outdoor: 'Rarely offered' },
  { feature: 'Guarantee', carmica: '12 months, documented', outdoor: 'Typically none' },
]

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
      name: 'Ceramic Coating in Pune',
      item: `${SITE_URL}/services/ceramic-coating-pune`,
    },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Ceramic Coating in Pune',
  description: 'Professional ceramic coating service applied in our studio with glossmeter verification and 1-year gloss guarantee.',
  serviceType: 'Car Detailing',
  provider: {
    '@type': 'LocalBusiness',
    name: BUSINESS_NAME,
    url: SITE_URL,
  },
  areaServed: {
    '@type': 'City',
    name: 'Pune',
  },
  priceRange: '₹₹₹',
}

const CeramicCoating = () => {
  return (
    <>
      <SEOHead
        title={`Ceramic Coating in Pune — Studio Applied, Glossmeter Verified | ${BRAND_NAME_SHORT}`}
        description={`Professional ceramic coating in Pune at ${BUSINESS_NAME}'s ${STUDIO_NEIGHBORHOOD} studio. SiO2 coating + machine polish + 1-year gloss guarantee. Complimentary pickup & drop.`}
        canonical="/services/ceramic-coating-pune"
        keywords="ceramic coating pune, ceramic coating pune price, best ceramic coating pune, SiO2 ceramic coating pune, car coating pune"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      {/* Header */}
      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Service</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            Ceramic Coating in Pune — Studio Applied, Glossmeter Guaranteed
          </h1>
          <p className="text-text-secondary leading-relaxed">
            Ceramic coating is the most effective way to protect your car&apos;s paint — but only when it&apos;s applied correctly and maintained consistently. At {BUSINESS_NAME}&apos;s {STUDIO_NEIGHBORHOOD} studio, every coating session is performed in a controlled environment, documented with a glossmeter, and backed by a 12-month guarantee.
          </p>
        </div>
      </SectionWrapper>

      {/* What is ceramic coating */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display font-light text-h2 text-text-primary mb-6">
              What Is Ceramic Coating?
            </h2>
            <p className="text-text-secondary leading-relaxed mb-6">
              Ceramic coating (SiO2-based) is a liquid polymer that chemically bonds with your car&apos;s factory paint to create a semi-permanent protective layer. Unlike wax or sealants, it:
            </p>
            <ul className="space-y-3">
              {[
                'Repels water and contaminants (hydrophobic effect)',
                'Protects against UV oxidation and colour fade',
                'Increases surface hardness — reduces fine scratches and swirl marks',
                'Significantly enhances gloss and paint depth',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                  <span className="text-accent-gold mt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Card className="p-8">
            <p className="text-xs font-mono text-accent-gold uppercase tracking-widest mb-6">The Problem With Most Coatings</p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Application in uncontrolled conditions, no verification, no follow-up. The coating is on — but nobody measures whether it worked.
            </p>
            <div className="mt-6 pt-6 border-t border-gold-subtle flex items-center justify-between">
              <div className="text-center">
                <GlossNumber value="60-75" size="base" />
                <p className="text-xs text-text-muted mt-1">Average Pune car</p>
              </div>
              <svg className="w-8 h-8 text-accent-gold/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <div className="text-center">
                <GlossNumber value="88-95" size="base" />
                <p className="text-xs text-accent-gold mt-1">After {BRAND_NAME_SHORT}</p>
              </div>
            </div>
          </Card>
        </div>
      </SectionWrapper>

      {/* How studio applies ceramic coating */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary mb-10">
            How {BRAND_NAME_SHORT} Applies Ceramic Coating
          </h2>
          <div className="space-y-8">
            {stages.map((stage) => (
              <div key={stage.number} className="flex gap-6">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-bg-elevated border border-accent-gold/30 flex items-center justify-center">
                  <span className="font-mono text-xs text-accent-gold">{stage.number}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">{stage.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{stage.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Pricing */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary mb-4">
            Ceramic Coating Price in Pune
          </h2>
          <p className="text-text-secondary mb-8 text-sm">
            We don&apos;t offer standalone one-time coating — because one-time doesn&apos;t produce a guaranteed result. Annual plan only.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-display font-semibold text-xl text-text-primary mb-2">Shield</h3>
              <p className="font-mono text-3xl text-accent-gold font-semibold mb-1">₹14,999</p>
              <p className="text-xs text-text-secondary mb-4">+ GST / year</p>
              <p className="text-sm text-text-secondary">2 coating sessions + 24 washes + guarantee + pickup/drop</p>
              <WABtn label="Book Shield" message="Hi, I'd like to book the Shield ceramic coating plan." variant="secondary" className="mt-5 w-full justify-center" />
            </Card>
            <Card className="p-6 ring-1 ring-accent-gold/40">
              <h3 className="font-display font-semibold text-xl text-accent-gold mb-2">Shield Elite</h3>
              <p className="font-mono text-3xl text-accent-gold font-semibold mb-1">₹20,000</p>
              <p className="text-xs text-text-secondary mb-4">+ GST / year</p>
              <p className="text-sm text-text-secondary">All Shield benefits + steam sanitisation + glass coating + headlight restoration + priority slots</p>
              <WABtn label="Book Shield Elite" message="Hi, I'd like to book the Shield Elite ceramic coating plan." className="mt-5 w-full justify-center" />
            </Card>
          </div>

          <p className="mt-6 text-center text-sm">
            <Link to="/plans" className="text-accent-gold hover:underline">View full plan comparison →</Link>
          </p>
        </div>
      </SectionWrapper>

      {/* Studio vs Mobile */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary mb-8">
            Why Location Matters — Our Studio vs. Mobile Detailing
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gold-subtle">
                  <th className="text-left py-4 pr-4 text-text-secondary font-normal">Feature</th>
                  <th className="text-center py-4 px-4 text-accent-gold font-medium">{BRAND_NAME_SHORT} Studio</th>
                  <th className="text-center py-4 pl-4 text-text-secondary font-normal">Mobile / Outdoor</th>
                </tr>
              </thead>
              <tbody>
                {vsTable.map((row) => (
                  <tr key={row.feature} className="border-b border-gold-subtle last:border-0">
                    <td className="py-4 pr-4 text-text-secondary">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-text-primary text-xs">{row.carmica}</td>
                    <td className="py-4 pl-4 text-center text-text-muted text-xs">{row.outdoor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Book Your Ceramic Coating Session in Pune
          </h2>
          <WABtn
            label="Book on WhatsApp →"
            message={`Hi, I'd like to book a ceramic coating session at ${BRAND_NAME_SHORT}.`}
            className="text-base px-8 py-4"
          />
        </div>
      </SectionWrapper>
    </>
  )
}

export default CeramicCoating
