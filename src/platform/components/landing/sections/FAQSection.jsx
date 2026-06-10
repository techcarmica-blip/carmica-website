import { useState } from 'react';

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left flex items-center justify-between py-5 gap-4"
        aria-expanded={open}
      >
        <span className="text-text-primary font-medium">{item.q}</span>
        <svg
          className={`w-4 h-4 flex-shrink-0 text-accent-gold transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
          viewBox="0 0 16 16" fill="none"
          aria-hidden="true"
        >
          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
      {open && (
        <div className="pb-5 -mt-1">
          <p className="text-text-secondary leading-relaxed">{item.a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQSection({ section }) {
  const { heading, items = [] } = section;

  return (
    <div className="section-padding border-b border-border">
      <div className="section-wrapper max-w-2xl mx-auto">
        <h2 className="font-display text-h2 text-text-primary mb-10">{heading}</h2>
        <div>
          {items.map((item, i) => (
            <FAQItem key={i} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
