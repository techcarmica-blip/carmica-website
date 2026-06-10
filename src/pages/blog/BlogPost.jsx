import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import SEOHead from '../../components/ui/SEOHead'
import SectionWrapper from '../../components/ui/SectionWrapper'
import { WhatsAppButton as WABtn } from '../../components/ui/WhatsAppCTA'
import { posts } from '../../data/blog'
import { SITE_URL, BUSINESS_NAME, BRAND_NAME_SHORT, STUDIO_CITY_LINE } from '../../constants/site'

const breadcrumbSchema = (post) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
    { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
  ],
})

const articleSchema = (post) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: post.title,
  description: post.metaDescription,
  author: {
    '@type': 'Organization',
    name: BUSINESS_NAME,
    url: SITE_URL,
  },
  publisher: {
    '@type': 'Organization',
    name: BUSINESS_NAME,
    url: SITE_URL,
  },
  datePublished: post.date,
  mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
})

const BlogPost = () => {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <SectionWrapper>
        <div className="text-center py-20">
          <h1 className="font-display text-h1 text-text-primary mb-4">Post not found</h1>
          <Link to="/blog" className="text-accent-gold hover:underline">Back to blog →</Link>
        </div>
      </SectionWrapper>
    )
  }

  const otherPosts = posts.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <>
      <SEOHead
        title={post.seoTitle}
        description={post.metaDescription}
        canonical={`/blog/${post.slug}`}
        ogType="article"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema(post))}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema(post))}</script>
      </Helmet>

      {/* Header */}
      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <nav className="text-xs text-text-secondary mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-accent-gold transition-colors">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-accent-gold transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-text-muted truncate max-w-[200px]">{post.title}</span>
          </nav>

          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-mono text-text-secondary">{post.date}</span>
            <span className="text-text-muted">·</span>
            <span className="text-xs font-mono text-text-secondary">{post.readTime}</span>
          </div>

          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            {post.title}
          </h1>
          <p className="text-text-secondary leading-relaxed">{post.excerpt}</p>

          {/* Author */}
          <div className="mt-8 pt-6 border-t border-gold-subtle flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent-gold/20 flex items-center justify-center">
              <span className="font-mono text-xs text-accent-gold">C</span>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">{BRAND_NAME_SHORT} Studio</p>
              <p className="text-xs text-text-secondary">{STUDIO_CITY_LINE}</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Content */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="prose-carmica space-y-10">
            {post.sections.map((section, i) => (
              <div key={i}>
                <h2 className="font-display font-semibold text-2xl text-text-primary mb-4">
                  {section.h2}
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 card text-center">
            <h3 className="font-display font-semibold text-xl text-text-primary mb-3">
              Check Your Car&apos;s Gloss Score at Our Pune Studio
            </h3>
            <p className="text-sm text-text-secondary mb-6">
              Book a free glossmeter reading — no commitment required.
            </p>
            <WABtn
              label="Book Free Gloss Check →"
              message={`Hi, I read your blog post on "${post.title}" and I'd like to book a free gloss check.`}
            />
          </div>
        </div>
      </SectionWrapper>

      {/* More posts */}
      {otherPosts.length > 0 && (
        <SectionWrapper className="bg-bg-surface">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display font-light text-xl text-text-primary mb-6">
              More from the Blog
            </h2>
            <div className="space-y-4">
              {otherPosts.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="group flex items-center justify-between gap-4 py-4 border-b border-gold-subtle last:border-0">
                  <div>
                    <h3 className="text-sm font-medium text-text-primary group-hover:text-accent-gold transition-colors leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-xs text-text-muted mt-1">{p.date} · {p.readTime}</p>
                  </div>
                  <svg className="w-4 h-4 text-accent-gold/50 group-hover:text-accent-gold group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </SectionWrapper>
      )}
    </>
  )
}

export default BlogPost
