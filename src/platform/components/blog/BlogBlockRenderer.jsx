import { WhatsAppButton } from '../../../components/ui/WhatsAppCTA';

function BlockHeading({ block }) {
  const Tag = `h${block.level || 2}`;
  const sizeMap = { 2: 'text-h2', 3: 'text-h3', 4: 'text-xl' };
  return (
    <Tag className={`font-display ${sizeMap[block.level] || 'text-h2'} text-text-primary mt-10 mb-4`}>
      {block.text}
    </Tag>
  );
}

function BlockParagraph({ block }) {
  return (
    <p className="text-text-secondary leading-relaxed mb-5">
      {block.text}
    </p>
  );
}

function BlockList({ block }) {
  const Tag = block.style === 'ordered' ? 'ol' : 'ul';
  return (
    <Tag className={`${block.style === 'ordered' ? 'list-decimal' : 'list-disc'} list-outside pl-6 mb-5 space-y-2`}>
      {block.items.map((item, i) => (
        <li key={i} className="text-text-secondary leading-relaxed">
          {item}
        </li>
      ))}
    </Tag>
  );
}

function BlockCallout({ block }) {
  const variantStyles = {
    tip: {
      border: 'border-accent-gold/40',
      bg: 'bg-accent-gold/5',
      label: 'Tip',
      labelColor: 'text-accent-gold',
    },
    warning: {
      border: 'border-[#D4820A]/40',
      bg: 'bg-[#D4820A]/5',
      label: 'Warning',
      labelColor: 'text-[#D4820A]',
    },
    info: {
      border: 'border-blue-500/40',
      bg: 'bg-blue-500/5',
      label: 'Note',
      labelColor: 'text-blue-400',
    },
  };
  const style = variantStyles[block.variant] || variantStyles.info;
  return (
    <div className={`border-l-2 ${style.border} ${style.bg} rounded-r-[4px] px-5 py-4 mb-5`}>
      <p className={`font-mono text-[10px] uppercase tracking-[0.3em] ${style.labelColor} mb-2`}>
        {style.label}
      </p>
      <p className="text-text-secondary leading-relaxed">{block.text}</p>
    </div>
  );
}

function BlockTable({ block }) {
  return (
    <div className="overflow-x-auto mb-5">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-border">
            {block.headers.map((h, i) => (
              <th
                key={i}
                className="text-left py-3 px-4 font-mono text-[10px] uppercase tracking-[0.25em] text-text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, ri) => (
            <tr key={ri} className="border-b border-border/50 hover:bg-bg-elevated/50 transition-colors">
              {row.map((cell, ci) => (
                <td key={ci} className="py-3 px-4 text-text-secondary">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BlockCTAInline({ block }) {
  return (
    <div
      className="rounded-[4px] border border-accent-gold/20 bg-accent-gold/5 p-6 my-8"
    >
      <h3 className="font-display text-h3 text-text-primary mb-2">{block.heading}</h3>
      <p className="text-text-secondary mb-5">{block.body}</p>
      <WhatsAppButton
        message={block.whatsappMessage}
        label={block.buttonLabel || 'Book on WhatsApp'}
        variant="primary"
      />
    </div>
  );
}

export default function BlogBlockRenderer({ sections = [] }) {
  return (
    <div className="prose-content">
      {sections.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return <BlockHeading key={i} block={block} />;
          case 'paragraph':
            return <BlockParagraph key={i} block={block} />;
          case 'list':
            return <BlockList key={i} block={block} />;
          case 'callout':
            return <BlockCallout key={i} block={block} />;
          case 'table':
            return <BlockTable key={i} block={block} />;
          case 'cta_inline':
            return <BlockCTAInline key={i} block={block} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
