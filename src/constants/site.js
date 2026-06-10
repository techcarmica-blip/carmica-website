/**
 * Single source of truth for business identity and contact details.
 */

export const BUSINESS_NAME = 'Carmica Auto Detail'

/** Logo / nav wordmark; legal entity is BUSINESS_NAME. */
export const BRAND_NAME_SHORT = 'Carmica'

export const SITE_URL = 'https://carmica.in'

export const SALE_EMAIL = 'sales@carmica.in'

export const PHONE_DIGITS = '9156490923'

export const PHONE_E164 = `+91${PHONE_DIGITS}`

/** WhatsApp number — same as phone (changed from 9209466801) — wa.me expects country code + digits, no + or spaces */
export const WHATSAPP_DIGITS = PHONE_DIGITS

export const WHATSAPP_WA_ME_ID = `91${WHATSAPP_DIGITS}`

export const PHONE_DISPLAY = `+91 ${PHONE_DIGITS.slice(0, 5)} ${PHONE_DIGITS.slice(5)}`

export const INSTAGRAM_HANDLE = 'carmicaautodetail'

export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`

export const INSTAGRAM_DISPLAY = `@${INSTAGRAM_HANDLE}`

export const ADDRESS_FULL =
  'Carmica, near Bramha Sun City, New Kalyani Nagar, Pune 411014'

export const ADDRESS_LINE = 'Carmica, near Bramha Sun City, New Kalyani Nagar, Pune'

export const CITY = 'Pune'

export const REGION = 'Maharashtra'

export const COUNTRY = 'IN'

export const POSTAL_CODE = '411014'

export const STUDIO_NEIGHBORHOOD = 'New Kalyani Nagar'

export const STUDIO_CITY_LINE = `${STUDIO_NEIGHBORHOOD}, ${CITY}`

export const ADDRESS_SCHEMA = {
  streetAddress: 'Near Bramha Sun City, New Kalyani Nagar',
  addressLocality: CITY,
  addressRegion: REGION,
  postalCode: POSTAL_CODE,
  addressCountry: COUNTRY,
}

export const STUDIO_HOURS_LABEL = 'Monday–Saturday, 9 AM – 7 PM'

export const STUDIO_HOURS_SHORT = 'Mon–Sat: 9 AM – 7 PM'

export const PLAN_BASIC_NAME = 'Carmica Signature (Basic)'

export const PLAN_PRO_NAME = 'Carmica Signature Black (Pro)'

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi, I'd like to book a free gloss check for my car."

export function whatsappUrl(message) {
  const text = message ?? DEFAULT_WHATSAPP_MESSAGE
  return `https://wa.me/${WHATSAPP_WA_ME_ID}?text=${encodeURIComponent(text)}`
}

export function telHref() {
  return `tel:${PHONE_E164}`
}

export function mailtoHref(subject) {
  const base = `mailto:${SALE_EMAIL}`
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base
}

export function googleMapsUrl() {
  return `https://maps.google.com/?q=${encodeURIComponent(ADDRESS_FULL)}`
}

// ── Meta Pixel ────────────────────────────────────────────────────────────────

export const META_PIXEL_ID = '1278613753137929'

/**
 * Fire a Meta Pixel standard event. Safe to call even if fbq hasn't loaded.
 * Usage: trackPixelEvent('Lead', { content_name: 'Hero WhatsApp' })
 */
export function trackPixelEvent(event, params) {
  window.fbq?.('track', event, params)
}

/** Convenience wrappers for the three events used across landing pages */
export const pixelTrack = {
  pageView:    ()       => trackPixelEvent('PageView'),
  viewContent: (name)   => trackPixelEvent('ViewContent', { content_name: name, content_category: 'Landing Page' }),
  lead:        (label)  => trackPixelEvent('Lead',        { content_name: label }),
  contact:     (label)  => trackPixelEvent('Contact',     { content_name: label }),
}

// ── Google Ads ────────────────────────────────────────────────────────────────

export const GADS_CONVERSION_ID = 'AW-17830495031'

/** Conversion labels — one per action created in Google Ads */
export const GADS_LABELS = {
  whatsappClick: 'WLn8CIKJ6KgcELeGn7ZC', // WhatsApp Click — Free Gloss Check
}

/**
 * Push a Google Ads conversion event to dataLayer.
 * GTM picks this up and fires the conversion tag — no gtag code needed in source.
 * Usage: gadsTrack.whatsappClick()
 */
function pushGadsConversion(label) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'gads_conversion',
    gads_conversion_label: label,
    gads_conversion_id: GADS_CONVERSION_ID,
  })
}

export const gadsTrack = {
  whatsappClick: () => pushGadsConversion(GADS_LABELS.whatsappClick),
}
