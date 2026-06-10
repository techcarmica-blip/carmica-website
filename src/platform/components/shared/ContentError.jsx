import { Link } from 'react-router-dom';

export default function ContentError({ type = 'content', message }) {
  const isNotFound = message === 'not_found';

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted mb-4">
          {isNotFound ? '404' : 'Error'}
        </p>
        <h1 className="font-display text-h2 text-text-primary mb-4">
          {isNotFound ? `This ${type} doesn't exist` : 'Failed to load'}
        </h1>
        <p className="text-text-secondary mb-8">
          {isNotFound
            ? `The ${type} you're looking for may have been moved or removed.`
            : `Something went wrong loading this ${type}. Please try again.`}
        </p>
        <div className="flex gap-4 justify-center">
          {type === 'article' && (
            <Link to="/articles" className="btn-secondary text-sm">
              Browse Articles
            </Link>
          )}
          <Link to="/" className="btn-primary text-sm">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
