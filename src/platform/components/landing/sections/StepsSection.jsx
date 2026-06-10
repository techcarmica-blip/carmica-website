export default function StepsSection({ section }) {
  const { eyebrow, heading, steps = [] } = section;

  return (
    <div className="section-padding border-b border-border">
      <div className="section-wrapper max-w-3xl mx-auto">
        <div className="text-center mb-12">
          {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted mb-3">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-h2 text-text-primary">{heading}</h2>
        </div>

        <div className="space-y-0">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-6 relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="absolute left-[22px] top-[52px] w-px h-[calc(100%-32px)] bg-border" />
              )}
              {/* Step number */}
              <div className="flex-shrink-0 w-11 h-11 rounded-full border border-accent-gold/30 flex items-center justify-center z-10 bg-bg-primary">
                <span className="font-mono text-xs text-accent-gold">{step.number}</span>
              </div>
              {/* Content */}
              <div className="pb-10">
                <h3 className="font-display text-h3 text-text-primary mb-2">{step.title}</h3>
                <p className="text-text-secondary leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
