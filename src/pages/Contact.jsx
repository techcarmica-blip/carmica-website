import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import SectionWrapper from '../components/ui/SectionWrapper'
import { WhatsAppButton as WABtn } from '../components/ui/WhatsAppCTA'
import {
  ADDRESS_FULL,
  BRAND_NAME_SHORT,
  BUSINESS_NAME,
  PHONE_DISPLAY,
  PHONE_E164,
  SALE_EMAIL,
  SITE_URL,
  STUDIO_CITY_LINE,
  STUDIO_HOURS_LABEL,
  INSTAGRAM_DISPLAY,
  INSTAGRAM_URL,
  ADDRESS_SCHEMA,
  googleMapsUrl,
  mailtoHref,
  telHref,
  whatsappUrl,
} from '../constants/site'

const contactDetails = [
  { label: 'Studio Address', value: ADDRESS_FULL, icon: '📍' },
  { label: 'WhatsApp', value: PHONE_DISPLAY, href: whatsappUrl(), icon: '💬' },
  { label: 'Phone', value: PHONE_DISPLAY, href: telHref(), icon: '📞' },
  { label: 'Email', value: SALE_EMAIL, href: mailtoHref(), icon: '✉️' },
  { label: 'Instagram', value: INSTAGRAM_DISPLAY, href: INSTAGRAM_URL, icon: '📸' },
  { label: 'Studio Hours', value: STUDIO_HOURS_LABEL, icon: '🕐' },
]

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
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 18.5523,
    longitude: 73.9042,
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
  servesCuisine: null,
  hasMap: googleMapsUrl(),
}

const Contact = () => {
  return (
    <>
      <SEOHead
        title={`Book a Free Gloss Check — ${BRAND_NAME_SHORT} Auto Detail Studio | ${STUDIO_CITY_LINE}`}
        description={`Book a free glossmeter reading at Carmica Auto Detail — ${STUDIO_CITY_LINE}, Pune. WhatsApp to schedule ceramic coating, PPF, or paint correction. Open Mon–Sat, 9 AM–7 PM.`}
        canonical="/contact"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      </Helmet>

      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Contact</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            Visit the Studio or Get in Touch
          </h1>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="space-y-5 mb-10">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="flex items-start gap-4 py-4 border-b border-gold-subtle">
                  <span className="text-lg leading-none mt-0.5">{detail.icon}</span>
                  <div>
                    <p className="text-xs font-mono text-text-secondary uppercase tracking-widest mb-1">{detail.label}</p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target={detail.href.startsWith('http') ? '_blank' : undefined}
                        rel={detail.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-text-primary hover:text-accent-gold transition-colors"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-text-primary">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <WABtn
              label="Book Free Gloss Check on WhatsApp"
              message="Hi, I'd like to book a free gloss check at Carmica."
              className="w-full justify-center"
            />
          </div>

          {/* Map + How to Book */}
          <div className="space-y-6">
            {/* Map placeholder */}
            <div className="card p-0 overflow-hidden h-56 flex items-center justify-center bg-bg-elevated">
              <div className="text-center p-6">
                <svg className="w-10 h-10 text-accent-gold/20 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-sm text-text-secondary">{ADDRESS_FULL}</p>
                <a
                  href={googleMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs text-accent-gold hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            {/* How to Book */}
            <div className="card p-6">
              <h2 className="font-display font-semibold text-xl text-text-primary mb-4">
                Book a Free Gloss Check
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed mb-5">
                WhatsApp us your name, car model, and preferred date. We&apos;ll confirm your slot within a few hours. Complimentary pickup available if needed.
              </p>
              <div className="space-y-3 text-sm text-text-secondary">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-mono text-xs flex-shrink-0">1</span>
                  <span>WhatsApp us your name + car model</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-mono text-xs flex-shrink-0">2</span>
                  <span>Choose studio visit or request pickup</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold font-mono text-xs flex-shrink-0">3</span>
                  <span>We confirm your slot within a few hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Location Pages - Internal Links */}
      <SectionWrapper className="bg-bg-surface">
        <div className="text-center mb-10">
          <h3 className="font-display font-semibold text-lg text-text-primary mb-6">
            Ceramic Coating & Services in Your Area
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

export default Contact
