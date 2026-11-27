import React, { useEffect, useRef, useState } from 'react';

/**
 * Reveal Component
 * Smooth, lightweight scroll reveal animation using native browser IntersectionObserver.
 * Fades in and gently slides elements upward with an Apple-style soft cubic-bezier curve.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.75,
  className = '',
  threshold = 0.1,
  width = 'w-full'
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect user's reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}s`,
        transitionDelay: `${delay}ms`,
        transform: isVisible ? 'translateY(0)' : `translateY(${y}px)`,
        opacity: isVisible ? 1 : 0,
      }}
      className={`transition-all cubic-bezier(0.16, 1, 0.3, 1) ease-out ${width} ${className}`}
    >
      {children}
    </div>
  );
}

