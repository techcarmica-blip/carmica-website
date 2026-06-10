import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useManifest } from '../hooks/useManifest';
import { WhatsAppButton } from '../../components/ui/WhatsAppCTA';
import { STUDIO_NEIGHBORHOOD } from '../../constants/site';

// ── Featured post — full-width horizontal card ──────────────────────────────
function FeaturedPost({ post }) {
  const primaryTag = post.tags?.[0] || 'Article';
  const accentTag = post.tags?.[1];

  return (
    <Link
      to={`/articles/${post.slug}`}
      className="group block"
      aria-label={`Featured article: ${post.title}`}
    >
      <div
        className="card overflow-hidden hover:border-gold-hover transition-colors duration-300"
        style={{ background: 'linear-gradient(135deg, #141414 0%, #111 100%)' }}
      >
        <div className="flex flex-col md:flex-row">
          {/* Left — content */}
          <div className="flex-1 p-7 md:p-10 flex flex-col justify-between gap-6">
            <div>
              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] px-3 py-1 rounded-full border border-accent-gold/30 text-accent-gold">
                  {primaryTag}
                </span>
                <span className="font-mono text-[11px] text-text-muted">{post.date}</span>
                {post.readTime && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-text-muted" />
                    <span className="font-mono text-[11px] text-text-muted">{post.readTime}</span>
                  </>
                )}
                <span
                  className="ml-auto font-mono text-[10px] uppercase tracking-[0.25em] text-accent-gold/50"
                >
                  Featured
                </span>
              </div>

              {/* Title */}
              <h2 className="font-display text-h2 text-text-primary mb-4 group-hover:text-accent-gold transition-colors leading-tight">
                {post.title}
              </h2>

              {/* Excerpt */}
              <p className="text-text-secondary leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-2 text-accent-gold font-mono text-xs uppercase tracking-[0.25em]">
              Read article
              <svg
                className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200"
                viewBox="0 0 16 16" fill="none"
                aria-hidden="true"
              >
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Right — decorative accent panel */}
          <div
            className="hidden md:flex flex-col items-center justify-center w-56 lg:w-64 flex-shrink-0 border-l border-border relative overflow-hidden"
            aria-hidden="true"
          >
            {/* Subtle radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)' }}
            />
            {/* Large typographic tag accents */}
            <div className="relative z-10 text-center px-6 space-y-3">
              <p
                className="font-display leading-none text-text-primary/10 select-none"
                style={{ fontSize: 'clamp(48px, 5vw, 72px)' }}
              >
                {primaryTag}
              </p>
              {accentTag && (
                <p
                  className="font-display leading-none text-accent-gold/15 select-none"
                  style={{ fontSize: 'clamp(32px, 3vw, 48px)' }}
                >
                  {accentTag}
                </p>
              )}
            </div>
            {/* Corner gold accent */}
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-accent-gold/15 rounded-tl-3xl" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── Standard article card ────────────────────────────────────────────────────
function ArticleCard({ post }) {
  return (
    <Link
      to={`/articles/${post.slug}`}
      className="group block h-full"
    >
      <div className="card p-6 h-full flex flex-col hover:border-gold-hover transition-colors duration-200">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags?.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border border-border text-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-display text-h3 text-text-primary mb-3 group-hover:text-accent-gold transition-colors flex-1">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-text-secondary leading-relaxed mb-5 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-3 font-mono text-[11px] text-text-muted mt-auto pt-4 border-t border-border/50">
          <span>{post.date}</span>
          {post.readTime && (
            <>
              <span className="w-1 h-1 rounded-full bg-text-muted flex-shrink-0" />
              <span>{post.readTime}</span>
            </>
          )}
          <span className="ml-auto text-accent-gold/60 group-hover:text-accent-gold transition-colors flex items-center gap-1">
            Read
            <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

// ── Tag filter bar ───────────────────────────────────────────────────────────
function TagFilterBar({ tags, activeTag, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`font-mono text-[11px] uppercase tracking-[0.25em] px-4 py-2 rounded-full border transition-colors duration-200 ${
          activeTag === null
            ? 'border-accent-gold text-accent-gold bg-accent-gold/10'
            : 'border-border text-text-muted hover:border-accent-gold/40 hover:text-text-secondary'
        }`}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelect(tag)}
          className={`font-mono text-[11px] uppercase tracking-[0.25em] px-4 py-2 rounded-full border transition-colors duration-200 ${
            activeTag === tag
              ? 'border-accent-gold text-accent-gold bg-accent-gold/10'
              : 'border-border text-text-muted hover:border-accent-gold/40 hover:text-text-secondary'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

// ── Loading skeleton ─────────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-10">
      {/* Featured card skeleton */}
      <div className="card overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="flex-1 p-10 space-y-4">
            <div className="flex gap-3">
              <div className="h-5 bg-bg-elevated rounded-full w-20" />
              <div className="h-5 bg-bg-elevated rounded w-24" />
            </div>
            <div className="h-8 bg-bg-elevated rounded w-3/4" />
            <div className="h-8 bg-bg-elevated rounded w-5/6" />
            <div className="space-y-2 pt-2">
              <div className="h-4 bg-bg-elevated rounded" />
              <div className="h-4 bg-bg-elevated rounded w-5/6" />
              <div className="h-4 bg-bg-elevated rounded w-4/6" />
            </div>
            <div className="h-4 bg-bg-elevated rounded w-28 pt-2" />
          </div>
          <div className="hidden md:block w-56 bg-bg-elevated/30 border-l border-border" />
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card p-6 space-y-3">
            <div className="flex gap-2">
              <div className="h-5 bg-bg-elevated rounded-full w-16" />
              <div className="h-5 bg-bg-elevated rounded-full w-20" />
            </div>
            <div className="h-6 bg-bg-elevated rounded w-4/5" />
            <div className="h-6 bg-bg-elevated rounded w-3/5" />
            <div className="space-y-2">
              <div className="h-3 bg-bg-elevated rounded" />
              <div className="h-3 bg-bg-elevated rounded w-5/6" />
              <div className="h-3 bg-bg-elevated rounded w-2/3" />
            </div>
            <div className="h-3 bg-bg-elevated rounded w-28 pt-2" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function PlatformBlogIndex() {
  const { manifest, loading, error } = useManifest();
  const [activeTag, setActiveTag] = useState(null);

  const allPosts = manifest?.blog || [];
  const featuredPost = allPosts[0] ?? null;
  const remainingPosts = allPosts.slice(1);

  // Build deduplicated, sorted tag list from all posts
  const allTags = useMemo(() => {
    const tagSet = new Set();
    allPosts.forEach((p) => p.tags?.forEach((t) => tagSet.add(t)));
    return [...tagSet].sort();
  }, [allPosts]);

  // Grid shows remaining posts, filtered by active tag
  const gridPosts = useMemo(() => {
    if (!activeTag) return remainingPosts;
    return remainingPosts.filter((p) => p.tags?.includes(activeTag));
  }, [remainingPosts, activeTag]);

  return (
    <>
      <Helmet>
        <title>Car Care Articles — Carmica Studio, Pune</title>
        <meta
          name="description"
          content="Expert guides on ceramic coating, paint protection, and car maintenance from the Carmica studio team in Pune."
        />
      </Helmet>

      <div className="min-h-screen">
        {/* ── Page header ── */}
        <header className="section-padding border-b border-border">
          <div className="section-wrapper">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-gold mb-3">
                  Knowledge Base
                </p>
                <h1 className="font-display text-h1 text-text-primary mb-3">
                  Car Care Articles
                </h1>
                <p className="text-text-secondary max-w-lg leading-relaxed">
                  Expert guides on ceramic coating, paint maintenance, and how to protect your car's finish — from the Carmica studio.
                </p>
              </div>
              {!loading && allPosts.length > 0 && (
                <p className="font-mono text-xs text-text-muted uppercase tracking-[0.25em] flex-shrink-0 pb-1">
                  {allPosts.length} {allPosts.length === 1 ? 'article' : 'articles'}
                </p>
              )}
            </div>
          </div>
        </header>

        {loading && (
          <div className="section-padding">
            <div className="section-wrapper">
              <LoadingSkeleton />
            </div>
          </div>
        )}

        {error && (
          <div className="section-padding">
            <div className="section-wrapper text-center py-16">
              <p className="text-text-muted">Failed to load articles. Please try again.</p>
            </div>
          </div>
        )}

        {!loading && !error && allPosts.length === 0 && (
          <div className="section-padding">
            <div className="section-wrapper text-center py-16">
              <p className="font-display text-h3 text-text-primary mb-2">No articles yet</p>
              <p className="text-text-muted">Check back soon — guides are being written.</p>
            </div>
          </div>
        )}

        {!loading && !error && allPosts.length > 0 && (
          <>
            {/* ── Featured post ── */}
            <div className="section-padding pb-0">
              <div className="section-wrapper">
                <FeaturedPost post={featuredPost} />
              </div>
            </div>

            {/* ── Tag filter + grid ── */}
            <div className="section-padding">
              <div className="section-wrapper space-y-8">
                {/* Tag filter bar */}
                {allTags.length > 1 && (
                  <div className="flex flex-col gap-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">
                      Filter by topic
                    </p>
                    <TagFilterBar
                      tags={allTags}
                      activeTag={activeTag}
                      onSelect={setActiveTag}
                    />
                  </div>
                )}

                {/* Grid */}
                {gridPosts.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-text-muted">
                      No other articles tagged &ldquo;{activeTag}&rdquo; yet.
                      <button
                        onClick={() => setActiveTag(null)}
                        className="ml-2 text-accent-gold/70 hover:text-accent-gold transition-colors underline underline-offset-2"
                      >
                        Show all
                      </button>
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {gridPosts.map((post) => (
                      <ArticleCard key={post.slug} post={post} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ── Bottom CTA strip ── */}
        {!loading && !error && (
          <div className="border-t border-border">
            <div className="section-wrapper py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <p className="font-display text-h3 text-text-primary mb-1">
                  Have a question about your car's paint?
                </p>
                <p className="text-sm text-text-secondary">
                  Book a free 10-minute gloss check at our {STUDIO_NEIGHBORHOOD} studio.
                </p>
              </div>
              <WhatsAppButton
                message="Hi, I read an article on Carmica and have a question about my car's paint."
                label="Book Free Gloss Check →"
                variant="primary"
                className="flex-shrink-0"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
