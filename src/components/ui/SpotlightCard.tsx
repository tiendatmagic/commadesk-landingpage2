'use client';

import React, { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Thẻ tương tác nhẹ với vầng sáng theo con trỏ chuột (0 re-render React).
 * Dùng CSS custom properties --mx / --my để GPU xử lý mượt 60fps.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 77, 56, 0.08)',
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el && e.pointerType === 'mouse') {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      el.style.setProperty('--spot-opacity', '1');
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      el.style.setProperty('--spot-opacity', '0');
    }
    onPointerLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          '--spot-color': spotlightColor,
        } as React.CSSProperties
      }
      className={`spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
