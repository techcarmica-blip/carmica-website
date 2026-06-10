import SEOHead from '../components/ui/SEOHead'
import SectionWrapper from '../components/ui/SectionWrapper'
import { WhatsAppButton as WABtn } from '../components/ui/WhatsAppCTA'

const steps = [
  {
    number: '01',
    title: 'Book a Free Gloss Check',
    time: '10 minutes · ₹0 · No obligation',
    body: 'WhatsApp us your car model and location. We\'ll schedule a studio visit — or arrange pickup if you prefer — and run a glossmeter reading on your paint. You\'ll see your car\'s current score and exactly what Carmica will bring it to.',
    highlight: null,
  },
  {
    number: '02',
    title: 'Choose Your Plan',
    time: 'Same day',
    body: 'Based on your car, usage, and goals, we\'ll recommend Shield or Shield Elite. Pay annually — your service calendar is confirmed from day one.',
    highlight: 'Shield from ₹14,999 + GST · Shield Elite from ₹20,000 + GST',
  },
  {
    number: '03',
    title: 'First Major Session (Day 1)',
    time: '1 full day · Pickup and drop included',
    body: 'Your car comes into the studio for its first full session. Clay bar, machine polish, SiO2 ceramic coating applied panel by panel. Pre and post glossmeter readings taken. You receive your baseline gloss report.',
    highlight: null,
  },
  {
    number: '04',
    title: 'Bi-Monthly Wash Visits',
    time: '45–60 minutes · Every 2 weeks',
    body: 'Every 2 weeks, bring your car into the studio (or we pick it up) for a ceramic shampoo wash visit. Consistent, scheduled, no need to think about it. Ceramic-safe products. Two-bucket method. Microfiber dry.',
    highlight: null,
  },
  {
    number: '05',
    title: 'Mid-Year Session (Month 6)',
    time: '1 full day',
    body: 'Second full coating + polish session at the studio. Gloss score re-verified. Any degradation caught and corrected at this point. Your coating is refreshed before the second half of the year.',
    highlight: null,
  },
  {
    number: '06',
    title: 'End-of-Year Guarantee Check',
    time: 'Month 12',
    body: 'Final glossmeter reading. If your score is at or above 85 GU — guarantee fulfilled. If not — we bring it back to standard at zero cost, before you renew.',
    highlight: 'Minimum 85 GU guaranteed — or we fix it free',
  },
]

const HowItWorks = () => {
  return (
    <>
      <SEOHead
        title="How Carmica Works — Studio Car Care with Gloss Guarantee | Pune"
        description="Book a free gloss check, choose your plan, and let Carmica handle everything from studio coating to bi-monthly washes with complimentary pickup. Serving East & Central Pune."
        canonical="/how-it-works"
        keywords="how car detailing subscription works, car care plan pune, ceramic coating process pune"
      />

      {/* Header */}
      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">The Process</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            How Carmica Works — From First Visit to Year-Long Guarantee
          </h1>
          <p className="text-text-secondary leading-relaxed">
            A systematic, documented process — from the first free gloss check to the end-of-year guarantee verification.
          </p>
        </div>
      </SectionWrapper>

      {/* Steps */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent-gold/30 via-accent-gold/10 to-transparent hidden sm:block" aria-hidden="true" />

            <div className="space-y-8">
              {steps.map((step, i) => (
                <div key={step.number} className="relative flex gap-6 sm:gap-8">
                  {/* Step number circle */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-bg-elevated border border-accent-gold/30 flex items-center justify-center">
                      <span className="font-mono text-xs font-semibold text-accent-gold">{step.number}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 pb-8 ${i === steps.length - 1 ? '' : ''}`}>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-3">
                      <h2 className="font-display font-semibold text-xl text-text-primary">{step.title}</h2>
                      <span className="font-mono text-xs text-text-secondary">{step.time}</span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4">{step.body}</p>
                    {step.highlight && (
                      <div className="inline-flex items-center gap-2 bg-accent-gold/10 border border-accent-gold/20 rounded-card px-4 py-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-gold flex-shrink-0" />
                        <span className="font-mono text-xs text-accent-gold">{step.highlight}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-light text-h2 text-text-primary mb-6">
            Start the Process
          </h2>
          <p className="text-text-secondary leading-relaxed mb-8">
            Book a free gloss check on WhatsApp. We&apos;ll assess your paint, walk you through the process, and recommend the right plan. No commitment required.
          </p>
          <WABtn
            label="Book a Free Gloss Check →"
            message="Hi, I'd like to book a free gloss check and understand how Carmica works."
            className="text-base px-8 py-4"
          />
        </div>
      </SectionWrapper>
    </>
  )
}

export default HowItWorks
