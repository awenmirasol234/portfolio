import { useEffect, useRef, useState } from 'react';

// Start loading shortly before the widget enters view and keep it mounted on return visits.
export function useNearViewport(rootMargin = '300px 0px') {
  const ref = useRef(null);
  const [ready, setReady] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (ready || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true);
    }, { rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ready, rootMargin]);

  return [ref, ready];
}
