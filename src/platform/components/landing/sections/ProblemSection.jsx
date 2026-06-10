export default function ProblemSection({ section }) {
  const { eyebrow, heading, paragraphs = [] } = section;

  return (
    <div className="section-padding border-b border-border">
      <div className="section-wrapper max-w-2xl mx-auto">
        {eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted mb-4">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-h2 text-text-primary mb-6">{heading}</h2>
        <div className="space-y-4">
          {paragraphs.map((para, i) => (
            <p key={i} className="text-text-secondary leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
