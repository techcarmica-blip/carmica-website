/**
 * Carmica service packages — single source of truth for all pricing and package names.
 * All pages referencing package names or prices must import from here.
 */

export const PACKAGES = [
  {
    category: 'ESSENTIALS',
    items: [
      {
        name: 'Pure',
        tagline: 'Foam wash that brings back the showroom shine',
        price: 499,
        billing: 'per visit',
      },
      {
        name: 'Fresh',
        tagline: 'Deep clean inside out — like your car just rolled off the lot',
        price: 2499,
        billing: 'per visit',
      },
      {
        name: 'Restore',
        tagline: 'Cut through swirls and scratches — paint like new',
        price: 4999,
        billing: 'per visit',
      },
    ],
  },
  {
    category: 'PROTECTION',
    items: [
      {
        name: 'Shield Starter',
        tagline: 'Single panel ceramic — try protection before you commit',
        price: 6999,
        billing: 'per visit',
      },
      {
        name: 'Shield',
        tagline: 'Entry-level ceramic protection — your car stays cleaner, longer',
        price: 9999,
        billing: 'per visit',
      },
      {
        name: 'Black Shield',
        tagline: 'Graphene coating — maximum gloss, years of protection',
        price: 14999,
        billing: 'per visit',
        badge: 'Carmica Gloss Certificate — 85 GU guaranteed for 12 months',
      },
      {
        name: 'Black Shield+',
        tagline: 'Graphene + PPF on high-impact zones — beauty and armour combined',
        price: 24999,
        billing: 'per visit',
        badge: 'Carmica Gloss Certificate — 85 GU guaranteed for 24 months',
      },
    ],
  },
  {
    category: 'ARMOUR',
    items: [
      {
        name: 'Stealth',
        tagline: 'Full body PPF — invisible protection against scratches and road damage',
        price: 65000,
        billing: 'per visit',
      },
      {
        name: 'Stealth+',
        tagline: 'Premium full body PPF — thicker film, stronger defence, flawless finish',
        price: 75000,
        billing: 'per visit',
      },
      {
        name: 'Stealth Elite',
        tagline: 'PPF with ceramic infusion — the last protection your car will ever need',
        price: 85000,
        billing: 'per visit',
      },
    ],
  },
  {
    category: 'MEMBERSHIP',
    items: [
      {
        name: 'Carmica Club Starter',
        tagline: '1 foam wash + 1 interior deep clean every month — keep your coating performing',
        price: 5999,
        billing: 'per month',
        note: 'First month at ₹2,999 for Black Shield and Black Shield+ customers',
      },
      {
        name: 'Carmica Club',
        tagline: '25 washes + 4 deep cleans per year — just ₹345 per visit',
        price: 9999,
        billing: 'per year',
      },
    ],
  },
]

// ─── Flat lookups by name ────────────────────────────────────────────────────

export const PKG = Object.fromEntries(
  PACKAGES.flatMap((cat) => cat.items.map((item) => [item.name, item]))
)

// ─── Formatted price helpers ─────────────────────────────────────────────────

/** Returns "₹4,999" */
export function fmtPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

/** Returns "From ₹4,999" */
export function fromPrice(name) {
  const pkg = PKG[name]
  if (!pkg) return ''
  return `From ${fmtPrice(pkg.price)}`
}

// ─── Package name constants (use these instead of raw strings) ───────────────

export const PKG_PURE          = 'Pure'
export const PKG_FRESH         = 'Fresh'
export const PKG_RESTORE       = 'Restore'
export const PKG_SHIELD_START  = 'Shield Starter'
export const PKG_SHIELD        = 'Shield'
export const PKG_BLACK_SHIELD  = 'Black Shield'
export const PKG_BLACK_SHIELD_PLUS = 'Black Shield+'
export const PKG_STEALTH       = 'Stealth'
export const PKG_STEALTH_PLUS  = 'Stealth+'
export const PKG_STEALTH_ELITE = 'Stealth Elite'
export const PKG_CLUB_STARTER  = 'Carmica Club Starter'
export const PKG_CLUB          = 'Carmica Club'
