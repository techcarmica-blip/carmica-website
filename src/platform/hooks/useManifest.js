import { useState, useEffect } from 'react';

let manifestCache = null;
let manifestPromise = null;

export function useManifest() {
  const [manifest, setManifest] = useState(manifestCache);
  const [loading, setLoading] = useState(!manifestCache);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (manifestCache) {
      setManifest(manifestCache);
      setLoading(false);
      return;
    }

    if (!manifestPromise) {
      manifestPromise = fetch('/content/manifest.json')
        .then((res) => {
          if (!res.ok) throw new Error(`Failed to load manifest: ${res.status}`);
          return res.json();
        })
        .then((data) => {
          manifestCache = data;
          return data;
        })
        .catch((err) => {
          manifestPromise = null;
          throw err;
        });
    }

    manifestPromise
      .then((data) => {
        setManifest(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { manifest, loading, error };
}
