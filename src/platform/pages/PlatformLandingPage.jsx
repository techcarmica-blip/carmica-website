import { useParams } from 'react-router-dom';
import { useContent } from '../hooks/useContent';
import LandingPageRenderer from '../components/landing/LandingPageRenderer';
import ContentError from '../components/shared/ContentError';

function LoadingSkeleton() {
  return (
    <div className="min-h-screen animate-pulse">
      <div className="section-padding border-b border-border">
        <div className="section-wrapper max-w-3xl mx-auto text-center">
          <div className="h-3 bg-bg-elevated rounded w-32 mb-5 mx-auto" />
          <div className="h-12 bg-bg-elevated rounded w-3/4 mb-5 mx-auto" />
          <div className="h-5 bg-bg-elevated rounded w-1/2 mb-8 mx-auto" />
          <div className="flex gap-3 justify-center">
            <div className="h-11 bg-bg-elevated rounded w-44" />
            <div className="h-11 bg-bg-elevated rounded w-32" />
          </div>
        </div>
      </div>
      <div className="section-padding">
        <div className="section-wrapper grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-bg-elevated rounded" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PlatformLandingPage() {
  const { slug } = useParams();
  const { content, loading, error } = useContent('landing', slug);

  if (loading) return <LoadingSkeleton />;
  if (error) return <ContentError type="landing page" message={error} />;
  if (!content) return null;

  return <LandingPageRenderer page={content} />;
}
