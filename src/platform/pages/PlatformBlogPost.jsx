import { useParams } from 'react-router-dom';
import { useContent } from '../hooks/useContent';
import BlogPostRenderer from '../components/blog/BlogPostRenderer';
import ContentError from '../components/shared/ContentError';

function LoadingSkeleton() {
  return (
    <div className="min-h-screen animate-pulse">
      <div className="section-padding border-b border-border">
        <div className="section-wrapper max-w-3xl mx-auto">
          <div className="h-3 bg-bg-elevated rounded w-40 mb-8" />
          <div className="h-3 bg-bg-elevated rounded w-24 mb-4" />
          <div className="h-10 bg-bg-elevated rounded w-4/5 mb-4" />
          <div className="h-5 bg-bg-elevated rounded w-full mb-2" />
          <div className="h-5 bg-bg-elevated rounded w-3/4 mb-6" />
          <div className="flex gap-4">
            <div className="h-3 bg-bg-elevated rounded w-28" />
            <div className="h-3 bg-bg-elevated rounded w-20" />
          </div>
        </div>
      </div>
      <div className="section-padding">
        <div className="section-wrapper max-w-3xl mx-auto space-y-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-4 bg-bg-elevated rounded" style={{ width: `${75 + (i % 3) * 10}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PlatformBlogPost() {
  const { slug } = useParams();
  const { content, loading, error } = useContent('blog', slug);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ContentError type="article" message={error} />;
  if (!content) return null;

  return <BlogPostRenderer post={content} />;
}
