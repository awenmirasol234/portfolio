import { useEffect, useRef, useState } from 'react';

// Start loading before the widget enters view and keep it mounted on return visits.
export function useNearViewport() {
  const ref = useRef(null);
  const [ready, setReady] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (ready || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true);
    }, { rootMargin: '1000px 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ready]);

  return [ref, ready];
}
