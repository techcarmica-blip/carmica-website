import { WhatsAppButton } from '../../../../components/ui/WhatsAppCTA';

export default function CTABannerSection({ section }) {
  const { heading, body, buttonLabel, whatsappMessage } = section;

  return (
    <div className="section-padding">
      <div className="section-wrapper">
        <div
          className="rounded-[4px] border border-accent-gold/25 p-10 md:p-14 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.06) 0%, rgba(0,0,0,0) 100%)' }}
        >
          <h2 className="font-display text-h2 text-text-primary mb-4">{heading}</h2>
          {body && (
            <p className="text-text-secondary mb-8 max-w-md mx-auto">{body}</p>
          )}
          <WhatsAppButton
            message={whatsappMessage}
            label={buttonLabel || 'Book on WhatsApp'}
            variant="primary"
          />
        </div>
      </div>
    </div>
  );
}
