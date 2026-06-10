import { Helmet } from 'react-helmet-async'
import SEOHead from '../../components/ui/SEOHead'
import SectionWrapper from '../../components/ui/SectionWrapper'
import Card from '../../components/ui/Card'
import { WhatsAppButton as WABtn } from '../../components/ui/WhatsAppCTA'
import { BRAND_NAME_SHORT, BUSINESS_NAME, STUDIO_NEIGHBORHOOD, SITE_URL } from '../../constants/site'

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
      name: 'Car Wash Top-Up',
      item: `${SITE_URL}/services/car-wash-top-up-pune`,
    },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Ceramic-Safe Car Wash & Top-Up in Pune',
  description: 'Bi-monthly ceramic-safe car wash and top-up service at our studio. Keep your ceramic coating active between main sessions. Complimentary pickup and drop available.',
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

const CarWashTopUp = () => {
  return (
    <>
      <SEOHead
        title={`Studio Car Wash & Top-Up Service Pune — Ceramic Safe | ${BRAND_NAME_SHORT}`}
        description={`Bi-monthly ceramic-safe car wash and top-up sessions at ${BUSINESS_NAME}'s Pune studio. Keep your coating active between main sessions. Complimentary pickup & drop available.`}
        canonical="/services/car-wash-top-up-pune"
        keywords="car wash pune, ceramic car wash pune, car wash top up pune, ceramic shampoo wash pune"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>

      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Service</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            Ceramic-Safe Studio Washes — Twice a Month, Every Month
          </h1>
          <p className="text-text-secondary leading-relaxed">
            The most common way a ceramic coating gets destroyed isn&apos;t UV or rain — it&apos;s the wrong shampoo. Most commercial washes and local car washers use alkaline shampoos that strip the hydrophobic layer from your coating over time. {BRAND_NAME_SHORT}&apos;s studio wash visits use only ceramic-safe products, applied with the correct technique, every time.
          </p>
        </div>
      </SectionWrapper>

      {/* Why Wash Method Matters */}
      <SectionWrapper>
        <div className="max-w-3xl">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Why Your Wash Method Matters
          </h2>
          <p className="text-text-secondary leading-relaxed mb-5">
            Once a ceramic coating is applied, contamination is your enemy. Bird droppings and tree sap are acidic — leaving them on a coated surface for 48+ hours begins to etch through the coating. A consistent bi-monthly studio wash removes contamination before it causes permanent damage.
          </p>
          <p className="text-text-secondary leading-relaxed">
            Regular car washes with alkaline products accelerate coating degradation. {BRAND_NAME_SHORT}&apos;s washes are formulated specifically to work with — not against — your ceramic coating.
          </p>
        </div>
      </SectionWrapper>

      {/* What Each Visit Includes */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-3xl">
          <h2 className="font-display font-light text-h2 text-text-primary mb-8">
            What Each Wash Visit Includes
          </h2>
          <Card className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-semibold text-xl text-text-primary">Studio Wash Visit</h3>
              <span className="font-mono text-xs text-accent-gold bg-accent-gold/10 border border-accent-gold/20 rounded-card px-3 py-1.5">
                45–60 minutes
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Ceramic-safe shampoo pre-rinse',
                'Two-bucket hand wash method with microfiber mitts',
                'Wheel and tyre clean',
                'Window exterior clean',
                'Microfiber dry — no water spots',
                'Quick interior dust wipe',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-text-secondary">
                  <span className="text-accent-gold flex-shrink-0">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </SectionWrapper>

      {/* Pickup for Washes */}
      <SectionWrapper>
        <div className="max-w-3xl">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Drop Off &amp; Go
          </h2>
          <p className="text-text-secondary leading-relaxed mb-5">
            Wash visits are self drop-off at the studio — they&apos;re 45–60 minutes, so most customers drop the car and grab a coffee nearby. The studio is in {STUDIO_NEIGHBORHOOD} with parking available on premises.
          </p>
          <p className="text-text-secondary leading-relaxed mb-8">
            Complimentary pickup and drop is available for all main coating, polish, and sanitisation sessions — just not the regular wash visits.
          </p>
          <WABtn
            label="Start Your Annual Wash Plan →"
            message={`Hi, I'd like to start an annual wash plan with ${BRAND_NAME_SHORT}.`}
            className="text-base px-8 py-4"
          />
        </div>
      </SectionWrapper>
    </>
  )
}

export default CarWashTopUp
