import { useState, useEffect, RefObject } from "react";

interface UseIntersectionObserverProps {
  elementRef: RefObject<Element>;
  threshold?: number | number[];
  rootMargin?: string;
}

export function useIntersectionObserver({
  elementRef,
  threshold = 0,
  rootMargin = "0px",
}: UseIntersectionObserverProps): boolean {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = elementRef?.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
      observer.disconnect();
    };
  }, [elementRef, threshold, rootMargin]);

  return isIntersecting;
}
