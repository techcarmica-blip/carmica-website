import SEOHead from '../components/ui/SEOHead'
import SectionWrapper from '../components/ui/SectionWrapper'
import Card from '../components/ui/Card'
import { WhatsAppButton as WABtn } from '../components/ui/WhatsAppCTA'
import {
  ADDRESS_FULL,
  BRAND_NAME_SHORT,
  BUSINESS_NAME,
  STUDIO_CITY_LINE,
  STUDIO_HOURS_LABEL,
  STUDIO_NEIGHBORHOOD,
  POSTAL_CODE,
  googleMapsUrl,
} from '../constants/site'

const studioFeatures = [
  {
    title: 'Controlled Lighting',
    body: 'Proper paint correction and coating application requires controlled lighting to reveal defects invisible in natural light. Our studio uses professional detailing lamps so every swirl mark, scratch, and contaminant is seen and addressed before coating goes on.',
  },
  {
    title: 'Temperature and Humidity',
    body: 'Ceramic coating cure time is sensitive to temperature and humidity. Applying coating in an uncontrolled outdoor environment risks uneven bonding. Our studio maintains conditions suited to professional application — every time.',
  },
  {
    title: 'Professional Equipment',
    body: 'Machine polishers, clay bars, foam cannons, professional SiO2 coating products, and a calibrated glossmeter. Equipment that produces repeatable, documentable results.',
  },
]

const distances = [
  { area: 'Koregaon Park', time: '5 min' },
  { area: 'Viman Nagar', time: '8 min' },
  { area: 'Kharadi', time: '10 min' },
  { area: 'Magarpatta', time: '12 min' },
  { area: 'Hadapsar', time: '15 min' },
  { area: 'Camp / Pune Station', time: '15 min' },
]

const pickupAreas = [
  'New Kalyani Nagar', 'Kalyani Nagar', 'Koregaon Park', 'Viman Nagar',
  'Kharadi', 'Wagholi', 'Magarpatta', 'Hadapsar', 'Camp',
  'Shivaji Nagar', 'Bund Garden',
]

const Studio = () => {
  return (
    <>
      <SEOHead
        title={`${BRAND_NAME_SHORT} Studio — ${STUDIO_CITY_LINE} | Professional Car Detailing Studio`}
        description={`Visit ${BUSINESS_NAME}'s car detailing studio in ${STUDIO_CITY_LINE}. Professional environment, controlled lighting, precision equipment. Serving East and Central Pune.`}
        canonical="/studio"
        keywords="car detailing studio pune, car care studio kalyani nagar, professional detailing studio pune"
      />

      {/* Header */}
      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Our Studio</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            The {BRAND_NAME_SHORT} Studio — {STUDIO_CITY_LINE}
          </h1>
          <p className="text-text-secondary leading-relaxed">
            Car detailing done properly needs the right environment. Open-air bays, parking lots, and mobile service vans can&apos;t provide the controlled conditions that produce consistent, guaranteed results. Our studio in {STUDIO_NEIGHBORHOOD} is purpose-built for precision car care.
          </p>
        </div>
      </SectionWrapper>

      {/* Why Studio Matters */}
      <SectionWrapper>
        <div className="mb-12">
          <h2 className="font-display font-light text-h2 text-text-primary mb-2">
            Why a Studio Makes the Difference
          </h2>
          <div className="w-12 h-px bg-accent-gold mt-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studioFeatures.map((f) => (
            <Card key={f.title} className="p-8">
              <h3 className="font-display font-semibold text-xl text-text-primary mb-4">{f.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.body}</p>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* Location & Access */}
      <SectionWrapper className="bg-bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display font-light text-h2 text-text-primary mb-8">
              Location & Access
            </h2>

            <div className="mb-6 p-5 bg-bg-elevated border border-gold-subtle rounded-card">
              <p className="text-xs font-mono text-accent-gold uppercase tracking-widest mb-2">Studio Address</p>
              <p className="text-text-primary font-medium">{ADDRESS_FULL}</p>
              <p className="text-sm text-text-secondary mt-1">Parking available on premises.</p>
            </div>

            <h3 className="text-sm font-medium text-text-primary mb-4">Easily accessible from:</h3>
            <div className="space-y-2 mb-8">
              {distances.map(({ area, time }) => (
                <div key={area} className="flex items-center justify-between py-2 border-b border-gold-subtle">
                  <span className="text-sm text-text-secondary">{area}</span>
                  <span className="font-mono text-xs text-accent-gold">{time}</span>
                </div>
              ))}
            </div>

            <div className="mb-8">
              <p className="text-sm text-text-secondary">
                <span className="text-text-primary font-medium">Studio Hours:</span> {STUDIO_HOURS_LABEL}
              </p>
              <p className="text-sm text-text-secondary mt-1">
                Closed Sundays except by prior appointment.
              </p>
            </div>

            <WABtn
              label="Book a Studio Visit"
              message={`Hi, I'd like to visit the ${BRAND_NAME_SHORT} studio in ${STUDIO_NEIGHBORHOOD}.`}
            />
          </div>

          {/* Map placeholder */}
          <div className="card p-0 overflow-hidden h-80 flex items-center justify-center bg-bg-elevated">
            <div className="text-center p-8">
              <svg className="w-16 h-16 text-accent-gold/20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-sm text-text-secondary mb-1">{STUDIO_CITY_LINE}</p>
              <p className="text-xs text-text-muted mb-4">{POSTAL_CODE}</p>
              <a
                href={googleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-accent-gold hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Pickup & Drop */}
      <SectionWrapper>
        <div className="max-w-4xl">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Complimentary Pickup & Drop
          </h2>
          <p className="text-text-secondary leading-relaxed mb-8 max-w-2xl">
            For all main coating, polish, and interior sanitisation sessions, Carmica provides complimentary pickup and drop across East and Central Pune. We collect your car, complete the studio service, and return it — same day or next morning depending on the service type. Bi-monthly ceramic wash visits are self drop-off.
          </p>

          <div className="mb-8">
            <p className="text-sm font-medium text-text-primary mb-4">Areas covered for pickup/drop:</p>
            <div className="flex flex-wrap gap-2">
              {pickupAreas.map((area) => (
                <span
                  key={area}
                  className="text-xs text-text-secondary bg-bg-elevated border border-gold-subtle rounded-card px-3 py-1.5"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <WABtn
            label="Arrange Pickup from My Location"
            message="Hi, I'd like to arrange a complimentary pickup for my car."
          />
        </div>
      </SectionWrapper>
    </>
  )
}

export default Studio
