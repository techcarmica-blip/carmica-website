import { ADDRESS_FULL, STUDIO_HOURS_LABEL, PLAN_PRO_NAME } from '../constants/site'

export const faqAboutService = [
  {
    q: 'What is a glossmeter and why does it matter?',
    a: 'A glossmeter measures paint reflectivity in Gloss Units (GU). We use it before and after every major service to document your car\'s improvement — and it\'s the basis of our 12-month guarantee. A score above 85 GU indicates a well-maintained, actively protected surface.',
  },
  {
    q: 'What is SiO2 ceramic coating?',
    a: 'SiO2 (silicon dioxide) ceramic coating is a professional-grade liquid polymer that bonds chemically with your car\'s paint. It provides hydrophobic protection, UV resistance, and enhanced gloss — and unlike wax, it\'s semi-permanent when maintained correctly.',
  },
  {
    q: 'How is Carmica Auto Detail different from a regular detailing shop?',
    a: 'Three things. A controlled studio environment. Documented glossmeter verification every session. A 12-month gloss guarantee that we back with a free return if the score drops.',
  },
  {
    q: 'Do I need to come to the studio?',
    a: 'For most visits, yes — this is how we guarantee the result. However, complimentary pickup and drop is available for all main coating sessions and top-up visits across East and Central Pune.',
  },
]

export const faqPricing = [
  {
    q: 'What\'s included in both plans?',
    a: `Both include 24 bi-monthly wash visits, 2 full coating + polish sessions, 2 deep cleaning sessions, glossmeter verification at every major service, the 1-year gloss guarantee, and complimentary pickup/drop. ${PLAN_PRO_NAME} adds a 3rd deep clean and priority scheduling.`,
  },
  {
    q: 'Can I pay in instalments?',
    a: 'Yes — 3-part payment available. Contact us on WhatsApp.',
  },
  {
    q: 'Is GST included?',
    a: 'No. 18% GST is additional.',
  },
  {
    q: 'What if I sell my car mid-year?',
    a: 'Your plan transfers to the new owner — contact us to facilitate. It\'s a strong resale talking point.',
  },
  {
    q: 'What if I\'m not happy with a service?',
    a: 'Contact us within 48 hours. We\'ll have your car back in the studio and address it at no charge.',
  },
]

export const faqGuarantee = [
  {
    q: 'What exactly does the 1-year gloss guarantee cover?',
    a: 'We guarantee your gloss score stays at or above 85 GU throughout the 12-month plan. If a reading at any scheduled session shows below 85 GU, we perform a corrective session at the studio at zero cost.',
  },
  {
    q: 'What voids the guarantee?',
    a: 'Physical paint damage (accidents, deep scratches), use of non-ceramic-safe shampoos between visits, or use of automatic car washes.',
  },
  {
    q: 'Does the guarantee cover physical damage?',
    a: 'No — the guarantee covers paint gloss degradation under normal use. Accidents, deep scratches, or use of alkaline shampoos void the guarantee.',
  },
]

export const faqStudio = [
  {
    q: 'Where is the studio?',
    a: `${ADDRESS_FULL}. Easily accessible from Koregaon Park, Viman Nagar, Kharadi, Magarpatta, Hadapsar, and Camp.`,
  },
  {
    q: 'What are studio hours?',
    a: `${STUDIO_HOURS_LABEL}. Closed Sundays except by prior appointment.`,
  },
  {
    q: 'Which areas do you cover for pickup and drop?',
    a: 'East and Central Pune — including Kalyani Nagar, Koregaon Park, Viman Nagar, Kharadi, Wagholi, Magarpatta, Hadapsar, Camp, Shivaji Nagar, and Bund Garden area.',
  },
]

export const allFAQ = [
  ...faqAboutService,
  ...faqPricing,
  ...faqGuarantee,
  ...faqStudio,
]
