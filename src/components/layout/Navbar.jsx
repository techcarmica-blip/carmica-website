import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { WhatsAppButton } from '../ui/WhatsAppCTA'
import { BRAND_NAME_SHORT, PLAN_BASIC_NAME, PLAN_PRO_NAME } from '../../constants/site'

const navLinks = [
  { label: 'Plans', href: '/plans' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Studio', href: '/studio' },
  {
    label: 'Services',
    children: [
      { label: PLAN_BASIC_NAME, href: '/lp/signature' },
      { label: PLAN_PRO_NAME, href: '/lp/signature-black' },
    ],
  },
  { label: 'Articles', href: '/articles' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group">
    <span className="font-display font-semibold text-2xl text-text-primary group-hover:text-accent-gold transition-colors duration-200 tracking-tight">
      {BRAND_NAME_SHORT}
    </span>
    <span
      className="hidden sm:block w-1.5 h-1.5 rounded-full bg-accent-gold"
      aria-hidden="true"
    />
  </Link>
)

const DropdownMenu = ({ items }) => (
  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-52 bg-bg-elevated border border-gold-subtle rounded-card shadow-gold-lg py-1 z-50">
    {items.map((item) => (
      <Link
        key={item.href}
        to={item.href}
        className="block px-4 py-2.5 text-sm text-text-secondary hover:text-accent-gold hover:bg-accent-gold/5 transition-colors duration-150"
      >
        {item.label}
      </Link>
    ))}
  </div>
)

const NavItem = ({ link }) => {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isActive = link.href && location.pathname === link.href

  if (link.children) {
    return (
      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button
          className="flex items-center gap-1 text-sm text-text-secondary hover:text-accent-gold transition-colors duration-200 py-1"
          onClick={() => setOpen(!open)}
        >
          {link.label}
          <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {open && <DropdownMenu items={link.children} />}
      </div>
    )
  }

  return (
    <Link
      to={link.href}
      className={`text-sm transition-colors duration-200 ${
        isActive ? 'text-accent-gold' : 'text-text-secondary hover:text-text-primary'
      }`}
    >
      {link.label}
    </Link>
  )
}

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    setMobileServicesOpen(false)
  }, [location])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-elevated/95 backdrop-blur-sm border-b border-gold-subtle shadow-lg'
          : 'bg-bg-elevated border-b border-gold-subtle'
      }`}
    >
      <div className="section-wrapper">
        <nav className="flex items-center justify-between h-16">
          <Logo />

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavItem key={link.label} link={link} />
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <WhatsAppButton
              label="Book Free Gloss Check"
              message="Hi, I'd like to book a free gloss check for my car."
              className="text-xs"
            />
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden flex flex-col gap-1.5 p-2"
          >
            <span className={`block w-6 h-px bg-text-primary transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px bg-text-primary transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-text-primary transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-bg-elevated border-t border-gold-subtle">
          <div className="section-wrapper py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              if (link.children) {
                return (
                  <div key={link.label}>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-text-secondary"
                    >
                      {link.label}
                      <svg className={`w-3.5 h-3.5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {mobileServicesOpen && (
                      <div className="pl-4 flex flex-col gap-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="block px-3 py-2 text-sm text-text-secondary hover:text-accent-gold"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block px-3 py-2.5 text-sm text-text-secondary hover:text-accent-gold transition-colors"
                >
                  {link.label}
                </Link>
              )
            })}
            <div className="pt-3 border-t border-gold-subtle mt-2">
              <WhatsAppButton
                label="Book Free Gloss Check"
                message="Hi, I'd like to book a free gloss check for my car."
                className="w-full justify-center"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
