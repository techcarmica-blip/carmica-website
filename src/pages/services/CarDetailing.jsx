import { Helmet } from 'react-helmet-async'
import SEOHead from '../../components/ui/SEOHead'
import SectionWrapper from '../../components/ui/SectionWrapper'
import Card from '../../components/ui/Card'
import { WhatsAppButton as WABtn } from '../../components/ui/WhatsAppCTA'
import { BRAND_NAME_SHORT, STUDIO_NEIGHBORHOOD, SITE_URL } from '../../constants/site'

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
      name: 'Car Detailing',
      item: `${SITE_URL}/services/car-detailing-pune`,
    },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Car Detailing in Pune',
  description: 'Professional car detailing service with interior and exterior deep clean, machine polish, and ceramic coating with glossmeter verification.',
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

const CarDetailing = () => {
  return (
    <>
      <SEOHead
        title={`Car Detailing in Pune — Studio-Grade Deep Clean & Polish | ${BRAND_NAME_SHORT}`}
        description={`Professional car detailing at ${BRAND_NAME_SHORT}'s Pune studio. Full interior + exterior detailing, machine polish, ceramic coating, glossmeter verified. ${STUDIO_NEIGHBORHOOD}.`}
        canonical="/services/car-detailing-pune"
        keywords="car detailing pune, car detailing service pune, professional car detailing pune, car deep clean pune"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Service</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            Car Detailing in Pune — Studio-Grade, Scientifically Verified
          </h1>
          <p className="text-text-secondary leading-relaxed">
            Car detailing is a systematic process of cleaning, correcting, and protecting every surface — inside and out. At {BRAND_NAME_SHORT}, every detailing session is performed at our {STUDIO_NEIGHBORHOOD} studio under proper lighting and controlled conditions, with a glossmeter reading before and after.
          </p>
        </div>
      </SectionWrapper>

      {/* What's Included */}
      <SectionWrapper>
        <h2 className="font-display font-light text-h2 text-text-primary mb-10">
          What&apos;s Included in a {BRAND_NAME_SHORT} Detailing Session
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-8">
            <h3 className="font-display font-semibold text-xl text-text-primary mb-5">Exterior</h3>
            <ul className="space-y-3">
              {[
                'Pre-wash foam cannon',
                'Clay bar decontamination',
                'Machine polish (swirl + scratch removal)',
                'SiO2 ceramic coating',
                'Tyre and rim deep clean',
                'Glass treatment',
                'Glossmeter — pre and post',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-text-secondary">
                  <span className="text-accent-gold flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-8">
            <h3 className="font-display font-semibold text-xl text-text-primary mb-5">Interior</h3>
            <ul className="space-y-3">
              {[
                'Full vacuum (seats, boot, mats, crevices)',
                'Dashboard + console wipe per material type',
                'Leather or fabric seat treatment',
                'Air vent clean',
                'Interior glass',
                'Door jamb wipe',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-text-secondary">
                  <span className="text-accent-gold flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </SectionWrapper>

      {/* How Often */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            How Often Should You Get Your Car Detailed?
          </h2>
          <p className="text-text-secondary leading-relaxed mb-5">
            Every 6 months. {BRAND_NAME_SHORT}&apos;s annual plan schedules exactly this — two full detailing sessions at 6-month intervals, with ceramic shampoo maintenance washes every 2 weeks in between. The washes preserve the detail. The sessions restore it.
          </p>
        </div>
      </SectionWrapper>

      {/* Why Studio */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Why Studio Detailing Beats Mobile Detailing
          </h2>
          <p className="text-text-secondary leading-relaxed mb-5">
            Proper paint correction requires professional lighting to reveal micro-scratches and swirl marks invisible outdoors. Ceramic coating requires controlled temperature for proper curing. {BRAND_NAME_SHORT}&apos;s studio provides both — and documents the result with a glossmeter.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {[
              { label: 'Studio Lighting', sub: 'Reveals all defects' },
              { label: 'Temperature Control', sub: 'Proper coating cure' },
              { label: 'Documented Results', sub: 'Glossmeter proof' },
            ].map((item) => (
              <div key={item.label} className="card p-5 text-center">
                <p className="text-sm font-medium text-text-primary mb-1">{item.label}</p>
                <p className="text-xs text-text-secondary">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Book a Detailing Session at the {BRAND_NAME_SHORT} Studio
          </h2>
          <WABtn
            label="Book on WhatsApp →"
            message={`Hi, I'd like to book a car detailing session at ${BRAND_NAME_SHORT}.`}
            className="text-base px-8 py-4"
          />
        </div>
      </SectionWrapper>
    </>
  )
}

export default CarDetailing
