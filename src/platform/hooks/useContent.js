import { useState, useEffect } from 'react';

const contentCache = {};

export function useContent(type, slug) {
  const cacheKey = `${type}/${slug}`;
  const [content, setContent] = useState(contentCache[cacheKey] ?? null);
  const [loading, setLoading] = useState(!contentCache[cacheKey]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!type || !slug) return;

    if (contentCache[cacheKey]) {
      setContent(contentCache[cacheKey]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/content/${type}/${slug}.json`)
      .then((res) => {
        if (!res.ok) {
          if (res.status === 404) throw new Error('not_found');
          throw new Error(`Failed to load content: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        contentCache[cacheKey] = data;
        setContent(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [type, slug, cacheKey]);

  return { content, loading, error };
}
