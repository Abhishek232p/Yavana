'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

type CursorVariant = 'default' | 'hover' | 'image';

export default function LuxuryCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trail1Ref = useRef<HTMLDivElement>(null);
  const trail2Ref = useRef<HTMLDivElement>(null);
  const trail3Ref = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const trail1Pos = useRef({ x: 0, y: 0 });
  const trail2Pos = useRef({ x: 0, y: 0 });
  const trail3Pos = useRef({ x: 0, y: 0 });

  const [variant, setVariant] = useState<CursorVariant>('default');
  const [visible, setVisible] = useState(false);
  const [isTouchDevice] = useState(() =>
    typeof window !== 'undefined' && (('ontouchstart' in window) || navigator.maxTouchPoints > 0)
  );
  const rafRef = useRef<number>(0);

  // Hide default cursor on non-touch devices
  useEffect(() => {
    if (isTouchDevice) return;

    // Hide default cursor
    document.body.style.cursor = 'none';
    const allElements = document.querySelectorAll('*');
    allElements.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.cursor = 'none';
    });

    return () => {
      document.body.style.cursor = '';
      allElements.forEach((el) => {
        const htmlEl = el as HTMLElement;
        htmlEl.style.cursor = '';
      });
    };
  }, []);

  // Lerp helper
  const lerp = useCallback((start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
  }, []);

  // Animation loop
  useEffect(() => {
    if (isTouchDevice) return;

    const animate = () => {
      // Dot follows exactly (fast lerp)
      dotPos.current.x = lerp(dotPos.current.x, mousePos.current.x, 0.35);
      dotPos.current.y = lerp(dotPos.current.y, mousePos.current.y, 0.35);

      // Ring follows with more delay
      ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.12);
      ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.12);

      // Trail dots - progressively more delay
      trail1Pos.current.x = lerp(trail1Pos.current.x, mousePos.current.x, 0.08);
      trail1Pos.current.y = lerp(trail1Pos.current.y, mousePos.current.y, 0.08);

      trail2Pos.current.x = lerp(trail2Pos.current.x, mousePos.current.x, 0.05);
      trail2Pos.current.y = lerp(trail2Pos.current.y, mousePos.current.y, 0.05);

      trail3Pos.current.x = lerp(trail3Pos.current.x, mousePos.current.x, 0.03);
      trail3Pos.current.y = lerp(trail3Pos.current.y, mousePos.current.y, 0.03);

      // Apply positions
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px)`;
      }
      if (ringRef.current) {
        const ringSize = variant === 'hover' ? 30 : 20;
        ringRef.current.style.transform = `translate(${ringPos.current.x - ringSize}px, ${ringPos.current.y - ringSize}px)`;
      }
      if (trail1Ref.current) {
        trail1Ref.current.style.transform = `translate(${trail1Pos.current.x - 3}px, ${trail1Pos.current.y - 3}px)`;
      }
      if (trail2Ref.current) {
        trail2Ref.current.style.transform = `translate(${trail2Pos.current.x - 2}px, ${trail2Pos.current.y - 2}px)`;
      }
      if (trail3Ref.current) {
        trail3Ref.current.style.transform = `translate(${trail3Pos.current.x - 1.5}px, ${trail3Pos.current.y - 1.5}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [isTouchDevice, lerp, variant]);

  // Mouse move listener
  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!visible) {
        // Initialize positions on first move to prevent jump
        dotPos.current.x = e.clientX;
        dotPos.current.y = e.clientY;
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        trail1Pos.current.x = e.clientX;
        trail1Pos.current.y = e.clientY;
        trail2Pos.current.x = e.clientX;
        trail2Pos.current.y = e.clientY;
        trail3Pos.current.x = e.clientX;
        trail3Pos.current.y = e.clientY;
        setVisible(true);
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isTouchDevice, visible]);

  // Hover detection on interactive elements
  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('.group') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('[data-cursor-hover]');

      const isImage =
        target.closest('img') ||
        target.closest('[data-cursor-image]') ||
        target.tagName === 'IMG';

      if (isImage) {
        setVariant('image');
      } else if (isInteractive) {
        setVariant('hover');
      } else {
        setVariant('default');
      }
    };

    const handleMouseOut = () => {
      setVariant('default');
    };

    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseout', handleMouseOut, { passive: true });

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [isTouchDevice]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  return (
    <>
      {/* Trail dots - very subtle */}
      <div
        ref={trail3Ref}
        className="fixed top-0 left-0 pointer-events-none z-[9998] will-change-transform"
        style={{
          opacity: visible ? 0.08 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        <div className="w-3 h-3 rounded-full bg-gold" />
      </div>

      <div
        ref={trail2Ref}
        className="fixed top-0 left-0 pointer-events-none z-[9998] will-change-transform"
        style={{
          opacity: visible ? 0.12 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        <div className="w-4 h-4 rounded-full bg-gold" />
      </div>

      <div
        ref={trail1Ref}
        className="fixed top-0 left-0 pointer-events-none z-[9998] will-change-transform"
        style={{
          opacity: visible ? 0.18 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        <div className="w-6 h-6 rounded-full bg-gold/30" />
      </div>

      {/* Main dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        <div
          className="w-2 h-2 rounded-full bg-gold transition-transform duration-200"
          style={{
            boxShadow: '0 0 6px rgba(196, 169, 106, 0.5)',
          }}
        />
      </div>

      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] will-change-transform"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        <div
          className="rounded-full transition-all duration-500 ease-out"
          style={{
            width: variant === 'hover' ? 60 : variant === 'image' ? 60 : 40,
            height: variant === 'hover' ? 60 : variant === 'image' ? 60 : 40,
            border: `1.5px solid ${
              variant === 'hover'
                ? 'rgba(196, 169, 106, 0.6)'
                : variant === 'image'
                ? 'rgba(107, 123, 94, 0.4)'
                : 'rgba(107, 123, 94, 0.25)'
            }`,
            background:
              variant === 'hover'
                ? 'rgba(196, 169, 106, 0.05)'
                : 'transparent',
          }}
        >
          {/* Zoom icon hint for images */}
          {variant === 'image' && (
            <div className="w-full h-full flex items-center justify-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(196, 169, 106, 0.5)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* CSS to hide cursor on all elements */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>
    </>
  );
}
