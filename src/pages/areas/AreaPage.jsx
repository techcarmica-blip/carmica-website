import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import SEOHead from '../../components/ui/SEOHead'
import SectionWrapper from '../../components/ui/SectionWrapper'
import Card from '../../components/ui/Card'
import { WhatsAppButton as WABtn } from '../../components/ui/WhatsAppCTA'
import { areas } from '../../data/areas'
import { plans } from '../../data/plans'
import { SITE_URL, ADDRESS_LINE } from '../../constants/site'

import { BUSINESS_NAME, PHONE_E164, SALE_EMAIL, ADDRESS_SCHEMA } from '../../constants/site'

const breadcrumbSchema = (areaName, slug) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Areas We Serve', item: `${SITE_URL}/areas` },
    { '@type': 'ListItem', position: 3, name: `Car Detailing ${areaName}`, item: `${SITE_URL}/areas/${slug}` },
  ],
})

const areaLocalBusinessSchema = (areaName, slug) => ({
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: BUSINESS_NAME,
  url: `${SITE_URL}/areas/${slug}`,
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
  areaServed: {
    '@type': 'City',
    name: areaName,
  },
  priceRange: '₹₹₹',
})

const AreaPage = () => {
  const { slug } = useParams()
  const area = areas.find((a) => a.slug === slug)

  if (!area) {
    return (
      <SectionWrapper>
        <div className="text-center py-20">
          <h1 className="font-display text-h1 text-text-primary mb-4">Area not found</h1>
          <Link to="/" className="text-accent-gold hover:underline">Return home →</Link>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <>
      <SEOHead
        title={area.seoTitle}
        description={area.metaDescription}
        canonical={`/areas/${area.slug}`}
        keywords={`car detailing ${area.name.toLowerCase()} pune, ceramic coating ${area.name.toLowerCase()} pune, car care ${area.name.toLowerCase()} pune`}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema(area.name, area.slug))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(areaLocalBusinessSchema(area.name, area.slug))}
        </script>
      </Helmet>

      {/* Hero */}
      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <nav className="text-xs text-text-secondary mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-accent-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-text-muted">Areas We Serve</span>
            <span>/</span>
            <span className="text-text-primary">{area.name}</span>
          </nav>

          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">
            {area.isStudioLocation ? 'Studio Location' : `Serving ${area.name}`}
          </p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            {area.h1}
          </h1>
          <p className="text-text-secondary leading-relaxed">{area.intro}</p>
        </div>
      </SectionWrapper>

      {/* Why it works for this area */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display font-light text-h2 text-text-primary mb-6">
              We Work With {area.name} Car Owners Who Want It Done Right
            </h2>
            <p className="text-text-secondary leading-relaxed mb-6">
              We work with car owners across {area.name} who want their paint protection done properly — not just a coating applied and forgotten. Every Carmica service is verified with a glossmeter, documented, and backed by a 1-year gloss guarantee.
            </p>

            {!area.isStudioLocation && (
              <div className="card p-5 mb-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-accent-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Drive time from {area.name}</p>
                  <p className="font-mono text-accent-gold font-semibold">Approx. {area.driveTime} via {area.driveRoute}</p>
                </div>
              </div>
            )}

            <WABtn
              label={`Book Car Detailing from ${area.name}`}
              message={`Hi, I'm from ${area.name} and I'd like to book a free gloss check for my car.`}
            />
          </div>

          {/* Services available */}
          <div>
            <h2 className="font-display font-light text-xl text-text-primary mb-5">
              Services Available for {area.name} Residents
            </h2>
            <div className="space-y-3">
              {[
                {
                  title: 'Full Ceramic Coating Sessions',
                  desc: `At our studio (${ADDRESS_LINE}) — SiO2 application, machine polish, glossmeter verification.`,
                },
                {
                  title: 'Bi-Monthly Ceramic Shampoo Washes',
                  desc: 'Drop-off at studio or complimentary pickup — ceramic-safe products, two-bucket method.',
                },
                {
                  title: 'Annual Plans with Gloss Guarantee',
                  desc: `${plans[0].name} (₹14,999 + GST) or ${plans[1].name} (₹20,000 + GST) — 1-year minimum 85 GU guaranteed.`,
                },
              ].map((s) => (
                <Card key={s.title} className="p-5">
                  <h3 className="text-sm font-medium text-text-primary mb-1">{s.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{s.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* How to Get Started */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            How to Get Started from {area.name}
          </h2>
          <p className="text-text-secondary leading-relaxed mb-8">
            WhatsApp us your car model and location. We&apos;ll arrange a free glossmeter reading at the studio, or pick up your car for the assessment. No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <WABtn
              label={`Book from ${area.name} →`}
              message={`Hi, I'm from ${area.name} and I'd like to arrange a free gloss check. Can you help?`}
              className="sm:w-auto"
            />
            <Link to="/plans" className="btn-secondary sm:w-auto text-center">
              View Plans & Pricing →
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* Nearby areas */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-light text-xl text-text-primary mb-6">
            Other Areas We Serve
          </h2>
          <div className="flex flex-wrap gap-2">
            {areas
              .filter((a) => a.slug !== slug)
              .map((a) => (
                <Link
                  key={a.slug}
                  to={`/areas/${a.slug}`}
                  className="text-xs text-text-secondary bg-bg-elevated border border-gold-subtle hover:border-gold-hover hover:text-accent-gold rounded-card px-3 py-2 transition-all"
                >
                  {a.name}
                </Link>
              ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}

export default AreaPage
