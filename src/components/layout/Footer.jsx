import { Link } from 'react-router-dom'
import {
  BRAND_NAME_SHORT,
  BUSINESS_NAME,
  ADDRESS_FULL,
  INSTAGRAM_URL,
  INSTAGRAM_DISPLAY,
  STUDIO_HOURS_SHORT,
  PLAN_BASIC_NAME,
  PLAN_PRO_NAME,
} from '../../constants/site'

const footerLinks = {
  pages: [
    { label: 'Home', href: '/' },
    { label: 'Plans', href: '/plans' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Studio', href: '/studio' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: PLAN_BASIC_NAME, href: '/lp/signature' },
    { label: PLAN_PRO_NAME, href: '/lp/signature-black' },
  ],
  areas: [
    { label: 'Kalyani Nagar', href: '/areas/kalyani-nagar' },
    { label: 'Koregaon Park', href: '/areas/koregaon-park' },
    { label: 'Viman Nagar', href: '/areas/viman-nagar' },
    { label: 'Kharadi', href: '/areas/kharadi' },
    { label: 'Magarpatta', href: '/areas/magarpatta' },
    { label: 'Hadapsar', href: '/areas/hadapsar' },
    { label: 'Wagholi', href: '/areas/wagholi' },
    { label: 'Camp', href: '/areas/camp' },
  ],
}

const Footer = () => {
  return (
    <footer className="bg-bg-surface border-t border-gold-subtle">
      <div className="section-wrapper py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-display font-semibold text-2xl text-text-primary hover:text-accent-gold transition-colors">
              {BRAND_NAME_SHORT}
            </Link>
            <p className="mt-4 text-sm text-text-secondary leading-relaxed">
              {BUSINESS_NAME} — Pune&apos;s first gloss-verified car care studio.
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-text-secondary">
              <p className="font-medium text-text-primary text-xs uppercase tracking-widest mb-2">Studio Address</p>
              <p>{ADDRESS_FULL}</p>
              <p>{STUDIO_HOURS_SHORT}</p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${BUSINESS_NAME} on Instagram`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-gold transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              {INSTAGRAM_DISPLAY}
            </a>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-medium text-accent-gold mb-4">Pages</h3>
            <ul className="space-y-2">
              {footerLinks.pages.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-medium text-accent-gold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-medium text-accent-gold mb-4">Areas We Serve</h3>
            <ul className="space-y-2">
              {footerLinks.areas.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved. {ADDRESS_FULL}.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-text-muted">
              Ceramic coating &middot; Car detailing &middot; Paint protection &middot; Pune
            </p>
            <Link to="/privacy-policy" className="text-xs text-text-muted hover:text-accent-gold transition-colors whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link to="/site-links" className="text-xs text-text-muted hover:text-accent-gold transition-colors whitespace-nowrap">
              All Pages
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
