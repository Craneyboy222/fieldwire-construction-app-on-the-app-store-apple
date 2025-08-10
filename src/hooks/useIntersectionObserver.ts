import { useEffect, useState } from 'react';

interface IntersectionObserverHookArgs {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
}

export const useIntersectionObserver = (
  elementRef: React.RefObject<Element>,
  { root = null, rootMargin = '0%', threshold = 0 }: IntersectionObserverHookArgs
) => {
  const [isIntersecting, setIsIntersecting] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { root, rootMargin, threshold }
    );

    elementRef.current && observer.observe(elementRef.current);

    return () => {
      observer.disconnect();
    };
  }, [elementRef, root, rootMargin, threshold]);

  return isIntersecting;
};