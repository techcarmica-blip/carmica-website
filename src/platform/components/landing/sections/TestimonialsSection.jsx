export default function TestimonialsSection({ section }) {
  const { heading, items = [] } = section;

  return (
    <div className="section-padding border-b border-border">
      <div className="section-wrapper">
        <h2 className="font-display text-h2 text-text-primary text-center mb-12">
          {heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <div key={i} className="card p-6">
              <blockquote className="text-text-secondary leading-relaxed mb-5 italic">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="border-t border-border pt-4">
                <p className="text-text-primary text-sm font-medium">{item.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mt-0.5">
                  {item.car}{item.area ? ` · ${item.area}` : ''}
                </p>

                {item.beforeGU && item.afterGU && (
                  <div className="flex items-center gap-3 mt-3">
                    <span className="font-mono text-sm" style={{ color: '#555' }}>
                      {item.beforeGU} GU
                    </span>
                    <svg className="w-6 h-3 flex-shrink-0" viewBox="0 0 24 12" fill="none">
                      <path d="M2 6 L19 6 M16 2 L21 6 L16 10" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="font-mono text-sm text-accent-gold font-semibold">
                      {item.afterGU} GU
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
