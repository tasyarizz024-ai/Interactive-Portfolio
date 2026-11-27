import React, { useEffect, useState, useRef } from 'react';

/**
 * CursorGlow Component
 * Vibrant, visible soft pink circular glow follower.
 * Tracks mouse movement with smooth organic lerp.
 */
export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [isVisible, setIsVisible] = useState(false);
  const targetRef = useRef({ x: -300, y: -300 });
  const currentRef = useRef({ x: -300, y: -300 });
  const requestRef = useRef(null);

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const handleMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      const ease = 0.16;
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * ease;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * ease;

      setPos({
        x: Math.round(currentRef.current.x),
        y: Math.round(currentRef.current.y),
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden transition-opacity duration-300"
      aria-hidden="true"
      style={{
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(196, 181, 253, 0.22) 0%, rgba(221, 214, 254, 0.12) 38%, rgba(243, 232, 255, 0.04) 60%, transparent 75%)`,
      }}
    />
  );
}
