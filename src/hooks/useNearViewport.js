import { useEffect, useState } from 'react';

export function useNearViewport(rootMargin = '300px 0px') {
  const [node, setNode] = useState(null);
  const [ready, setReady] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (ready || !node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true);
    }, { rootMargin });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ready, rootMargin, node]);

  return [setNode, ready];
}
