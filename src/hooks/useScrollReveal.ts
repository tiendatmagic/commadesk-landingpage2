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

    const hideElBelowFold = (el: HTMLElement) => {
      if (el.classList.contains('is-revealed')) {
        el.classList.remove('is-revealed');
        el.querySelectorAll('.text-blur-wipe').forEach((w) =>
          w.classList.remove('is-revealed')
        );
      }
    };

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach(revealEl);
      return;
    }

    const checkViewport = () => {
      const vh = window.innerHeight;
      revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.88 && rect.bottom >= 0) {
          revealEl(el);
        } else if (rect.top > vh + 60) {
          hideElBelowFold(el);
        }
      });
    };

    checkViewport();
    const timeoutId = window.setTimeout(checkViewport, 120);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            revealEl(el);
          } else if (entry.boundingClientRect.top > window.innerHeight + 60) {
            hideElBelowFold(el);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -70px 0px',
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
