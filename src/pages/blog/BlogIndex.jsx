import { Link } from 'react-router-dom'
import SEOHead from '../../components/ui/SEOHead'
import SectionWrapper from '../../components/ui/SectionWrapper'
import Card from '../../components/ui/Card'
import { posts } from '../../data/blog'

const BlogIndex = () => {
  return (
    <>
      <SEOHead
        title="Car Care Blog — Ceramic Coating, Detailing & Pune Car Guides | Carmica"
        description="Expert car care guides from Carmica Pune. Ceramic coating tips, paint protection comparisons, detailing schedules, and advice specific to Pune's climate."
        canonical="/blog"
      />

      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Blog</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            Car Care Guides & Advice
          </h1>
          <p className="text-text-secondary leading-relaxed">
            Expert guides from Carmica&apos;s studio. Ceramic coating, paint protection, detailing advice specific to Pune&apos;s climate and road conditions.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
              <Card className="p-6 h-full flex flex-col gap-4 group-hover:border-gold-hover transition-all duration-200">
                {/* Date + Read time */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-text-muted">{post.date}</span>
                  <span className="text-text-muted">·</span>
                  <span className="text-xs font-mono text-text-muted">{post.readTime}</span>
                </div>

                <h2 className="font-display font-semibold text-xl text-text-primary leading-snug group-hover:text-accent-gold transition-colors">
                  {post.title}
                </h2>

                <p className="text-sm text-text-secondary leading-relaxed flex-1">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 text-accent-gold text-sm mt-auto">
                  <span>Read article</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </SectionWrapper>
    </>
  )
}

export default BlogIndex
