import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogBlockRenderer from './BlogBlockRenderer';
import { WhatsAppButton } from '../../../components/ui/WhatsAppCTA';
import { BRAND_NAME_SHORT, BUSINESS_NAME, SITE_URL } from '../../../constants/site';

function ArticleSchema({ post }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.meta.seoTitle || post.header.title,
    description: post.meta.description,
    image: post.header.featuredImage || null,
    author: {
      '@type': 'Organization',
      name: post.header.author?.name || `${BRAND_NAME_SHORT} Studio`,
    },
    datePublished: post.meta.publishedDate,
    dateModified: post.meta.modifiedDate || post.meta.publishedDate,
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.svg`,
      },
    },
  };
  return (
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
  );
}

export default function BlogPostRenderer({ post }) {
  const { meta, header, sections = [], cta } = post;

  return (
    <>
      <Helmet>
        <title>{meta.seoTitle || meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.keywords?.length > 0 && (
          <meta name="keywords" content={meta.keywords.join(', ')} />
        )}
        <link rel="canonical" href={`${SITE_URL}${meta.canonical}`} />
      </Helmet>
      <ArticleSchema post={post} />

      <article className="min-h-screen">
        {/* Article header */}
        <header className="section-padding border-b border-border">
          <div className="section-wrapper max-w-3xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 mb-8 font-mono text-[11px] uppercase tracking-[0.25em] text-text-muted">
              <Link to="/" className="hover:text-text-secondary transition-colors">Home</Link>
              <span>/</span>
              <Link to="/articles" className="hover:text-text-secondary transition-colors">Articles</Link>
              <span>/</span>
              <span className="text-accent-gold/70 truncate max-w-[200px]">{header.eyebrow}</span>
            </nav>

            {header.eyebrow && (
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-gold mb-4">
                {header.eyebrow}
              </p>
            )}
            <h1 className="font-display text-h1 text-text-primary mb-5">
              {header.title}
            </h1>
            {header.excerpt && (
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                {header.excerpt}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
              {header.author?.name && (
                <span>{header.author.name}</span>
              )}
              {header.date && (
                <>
                  <span className="w-1 h-1 rounded-full bg-text-muted" />
                  <span>{header.date}</span>
                </>
              )}
              {header.readTime && (
                <>
                  <span className="w-1 h-1 rounded-full bg-text-muted" />
                  <span>{header.readTime}</span>
                </>
              )}
            </div>

            {header.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-5">
                {header.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-border text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Article body */}
        <div className="section-padding">
          <div className="section-wrapper max-w-3xl mx-auto">
            <BlogBlockRenderer sections={sections} />

            {/* End CTA */}
            {cta && (
              <div className="mt-14 pt-10 border-t border-border">
                <h2 className="font-display text-h2 text-text-primary mb-3">{cta.heading}</h2>
                <p className="text-text-secondary mb-6">{cta.body}</p>
                <WhatsAppButton
                  message={cta.whatsappMessage}
                  label={cta.buttonLabel || 'Book on WhatsApp'}
                  variant="primary"
                />
              </div>
            )}

            {/* Back link */}
            <div className="mt-12">
              <Link
                to="/articles"
                className="font-mono text-xs uppercase tracking-[0.25em] text-text-muted hover:text-accent-gold transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                All Articles
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
