import { PLAN_BASIC_NAME, PLAN_PRO_NAME } from '../constants/site'

export const plans = [
  {
    id: 'shield',
    name: PLAN_BASIC_NAME,
    price: '₹14,999',
    priceNote: '+ GST / year',
    tagline: 'The complete annual system for serious car owners.',
    bestFor: 'Daily drivers, sedans, SUVs, hatchbacks',
    featured: false,
    features: [
      { label: '24 ceramic shampoo wash visits', detail: '2x monthly, at studio' },
      { label: '2 full coating + machine polish sessions', detail: '6-month intervals' },
      { label: '2 deep interior + exterior cleaning sessions', detail: null },
      { label: 'Glossmeter reading', detail: 'before and after every major session' },
      { label: '1-year gloss guarantee', detail: '85 GU minimum' },
      { label: 'Complimentary pickup & drop', detail: 'for coating & polish sessions only' },
    ],
  },
  {
    id: 'shield-elite',
    name: PLAN_PRO_NAME,
    price: '₹20,000',
    priceNote: '+ GST / year',
    tagline: 'For cars that warrant elite attention.',
    bestFor: 'Premium SUVs, luxury cars, enthusiast owners',
    featured: true,
    features: [
      { label: '24 ceramic shampoo wash visits', detail: '2x monthly, at studio' },
      { label: '2 full coating + machine polish sessions', detail: '6-month intervals' },
      { label: '2 interior sanitisation sessions using steam', detail: 'deep clean without chemicals' },
      { label: 'Glass coating', detail: 'all exterior glass surfaces' },
      { label: 'Headlight restoration', detail: 'clarity + UV protection coating' },
      { label: 'Glossmeter reading', detail: 'before and after every major session' },
      { label: '1-year gloss guarantee', detail: '85 GU minimum' },
      { label: 'Complimentary pickup & drop', detail: 'for all services except bi-monthly wash visits' },
      { label: 'Priority scheduling', detail: 'guaranteed slot within 48 hours' },
    ],
  },
]

export const comparisonRows = [
  { label: 'Annual Price', shield: '₹14,999 + GST', elite: '₹20,000 + GST' },
  { label: 'Ceramic Shampoo Washes (Studio)', shield: '24/year (2x monthly)', elite: '24/year (2x monthly)' },
  { label: 'Coating + Polish Sessions', shield: '2/year', elite: '2/year' },
  { label: 'Interior Sanitisation (Steam)', shield: false, elite: '2/year' },
  { label: 'Glass Coating', shield: false, elite: true },
  { label: 'Headlight Restoration', shield: false, elite: true },
  { label: 'Glossmeter Verification', shield: true, elite: true },
  { label: '1-Year Gloss Guarantee', shield: true, elite: true },
  { label: 'Pickup & Drop — Coating Sessions', shield: true, elite: true },
  { label: 'Pickup & Drop — Wash Visits', shield: false, elite: false },
  { label: 'Priority Scheduling', shield: false, elite: true },
]
