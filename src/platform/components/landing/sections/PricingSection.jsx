import { WhatsAppButton } from '../../../../components/ui/WhatsAppCTA';

export default function PricingSection({ section }) {
  const { heading, note, plans = [] } = section;

  return (
    <div className="section-padding border-b border-border">
      <div className="section-wrapper">
        <div className="text-center mb-12">
          <h2 className="font-display text-h2 text-text-primary mb-3">{heading}</h2>
          {note && <p className="text-text-secondary">{note}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`card p-7 ${plan.featured ? 'border-accent-gold/40' : ''}`}
            >
              {plan.featured && (
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-gold mb-3">
                  Most Popular
                </p>
              )}
              <h3 className="font-display text-h3 text-text-primary mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1.5 mb-5">
                <span className="font-display text-4xl text-text-primary">{plan.price}</span>
                <span className="text-sm text-text-muted">{plan.priceNote}</span>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, fi) => (
                  <li key={fi} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <svg className="w-4 h-4 text-accent-gold flex-shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none">
                      <path d="M13 4L6.5 11L3 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <WhatsAppButton
                message={`Hi, I'm interested in the ${plan.name} plan.`}
                label="Book This Plan"
                variant={plan.featured ? 'primary' : 'secondary'}
                className="w-full justify-center"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
