'use client';

import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>(
      '.scroll-blur-reveal, .scroll-fade-up, .scroll-scale-up, .text-blur-wipe'
    );

    if (!revealElements.length) return;

    const revealEl = (el: HTMLElement) => {
      if (!el.classList.contains('is-revealed')) {
        el.classList.add('is-revealed');
        el.querySelectorAll('.text-blur-wipe').forEach((w) =>
          w.classList.add('is-revealed')
        );
      }
    };

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach(revealEl);
      return;
    }

    const checkViewport = () => {
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.92 && rect.bottom >= -50) {
          revealEl(el);
        }
      });
    };

    checkViewport();
    const timeoutId = window.setTimeout(checkViewport, 120);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEl(entry.target as HTMLElement);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: '40px 0px -20px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', checkViewport, { passive: true });

    return () => {
      window.clearTimeout(timeoutId);
      observer.disconnect();
      window.removeEventListener('scroll', checkViewport);
    };
  }, []);
}
