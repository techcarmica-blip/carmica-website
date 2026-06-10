import { Link } from 'react-router-dom';
import { WhatsAppButton } from '../../../../components/ui/WhatsAppCTA';

export default function HeroSection({ section }) {
  const { eyebrow, headline, subheadline, ctaPrimary, ctaSecondary, trustBadges = [] } = section;

  return (
    <div className="section-padding border-b border-border text-center">
      <div className="section-wrapper max-w-3xl mx-auto">
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-gold mb-5">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-hero text-text-primary mb-5">
          {headline}
        </h1>
        {subheadline && (
          <p className="text-text-secondary text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            {subheadline}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {ctaPrimary && (
            <WhatsAppButton
              message={ctaPrimary.whatsappMessage}
              label={ctaPrimary.label}
              variant="primary"
            />
          )}
          {ctaSecondary && (
            ctaSecondary.href?.startsWith('#') ? (
              <a href={ctaSecondary.href} className="btn-secondary">
                {ctaSecondary.label}
              </a>
            ) : (
              <Link to={ctaSecondary.href || '#'} className="btn-secondary">
                {ctaSecondary.label}
              </Link>
            )
          )}
        </div>

        {trustBadges.length > 0 && (
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            {trustBadges.map((badge, i) => (
              <span
                key={i}
                className="font-mono text-[10px] uppercase tracking-[0.25em] px-3 py-1.5 rounded-full border border-accent-gold/25 text-accent-gold/70"
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
