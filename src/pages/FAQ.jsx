import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import SEOHead from '../components/ui/SEOHead'
import SectionWrapper from '../components/ui/SectionWrapper'
import { WhatsAppButton as WABtn } from '../components/ui/WhatsAppCTA'
import { faqAboutService, faqPricing, faqGuarantee, faqStudio } from '../data/faq'

const faqSections = [
  { title: 'About the Service', items: faqAboutService },
  { title: 'About Pricing', items: faqPricing },
  { title: 'About the Guarantee', items: faqGuarantee },
  { title: 'About the Studio', items: faqStudio },
]

const allFAQForSchema = [...faqAboutService, ...faqPricing, ...faqGuarantee, ...faqStudio]

const FAQItem = ({ item, isOpen, onToggle }) => (
  <div className="card">
    <button
      onClick={onToggle}
      className="w-full flex items-start justify-between gap-4 p-5 text-left"
      aria-expanded={isOpen}
    >
      <span className={`text-sm font-medium leading-relaxed transition-colors ${isOpen ? 'text-accent-gold' : 'text-text-primary'}`}>
        {item.q}
      </span>
      <span className={`text-accent-gold font-mono text-xl transition-transform duration-200 flex-shrink-0 leading-none ${isOpen ? 'rotate-45' : ''}`}>
        +
      </span>
    </button>
    {isOpen && (
      <div className="px-5 pb-5">
        <p className="text-sm text-text-secondary leading-relaxed border-t border-gold-subtle pt-4">
          {item.a}
        </p>
      </div>
    )}
  </div>
)

const FAQ = () => {
  const [openItems, setOpenItems] = useState({})

  const toggle = (sectionIdx, itemIdx) => {
    const key = `${sectionIdx}-${itemIdx}`
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFAQForSchema.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <>
      <SEOHead
        title="FAQ — Carmica Studio Car Care Plans | Pune Ceramic Coating Questions"
        description="All your questions about Carmica's car care plans, ceramic coating, glossmeter guarantee, studio location, and pickup/drop answered."
        canonical="/faq"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">FAQ</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            Frequently Asked Questions
          </h1>
          <p className="text-text-secondary leading-relaxed">
            Everything you need to know about Carmica&apos;s studio, plans, guarantee, and how the glossmeter verification works.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-3xl mx-auto space-y-12">
          {faqSections.map((section, sIdx) => (
            <div key={section.title}>
              <h2 className="font-display font-semibold text-xl text-accent-gold mb-5 pb-3 border-b border-gold-subtle">
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.items.map((item, iIdx) => (
                  <FAQItem
                    key={iIdx}
                    item={item}
                    isOpen={!!openItems[`${sIdx}-${iIdx}`]}
                    onToggle={() => toggle(sIdx, iIdx)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-12 text-center">
          <p className="text-text-secondary mb-5">Can&apos;t find your answer?</p>
          <WABtn
            label="WhatsApp Us Your Question →"
            message="Hi, I have a question about Carmica."
            variant="secondary"
          />
        </div>
      </SectionWrapper>
    </>
  )
}

export default FAQ
