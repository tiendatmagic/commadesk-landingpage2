'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const REVEAL_SELECTOR =
  '.scroll-blur-reveal, .scroll-fade-up, .scroll-scale-up, .text-blur-wipe';

export function ScrollRevealManager() {
  const pathname = usePathname();

  useEffect(() => {
    const observed = new WeakSet<Element>();
    let rafId = 0;

    const revealEl = (el: Element) => {
      if (!el.hasAttribute('data-revealed')) {
        el.setAttribute('data-revealed', 'true');
        el.classList.add('is-revealed');
        el.querySelectorAll('.text-blur-wipe').forEach((w) => {
          w.setAttribute('data-revealed', 'true');
          w.classList.add('is-revealed');
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEl(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    const scanAndReveal = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const elements = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);

      elements.forEach((el) => {
        if (el.hasAttribute('data-revealed')) return;

        const rect = el.getBoundingClientRect();
        // Reveal elements already inside or above the bottom edge of viewport
        if (rect.top <= vh * 0.96 && rect.bottom >= -50) {
          revealEl(el);
          observer.unobserve(el);
        } else if (rect.bottom < 0) {
          // Already scrolled past above viewport: ensure never stuck hidden
          revealEl(el);
          observer.unobserve(el);
        } else if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    const scheduleScan = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(scanAndReveal);
      }
    };

    // Initial scans (immediate + after layout/fonts settle)
    scanAndReveal();
    const timeoutId = window.setTimeout(scanAndReveal, 150);

    // Watch for dynamically mounted/remounted nodes (language switch, tabs, HMR)
    const mutationObserver = new MutationObserver(scheduleScan);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    window.addEventListener('scroll', scheduleScan, { passive: true });
    window.addEventListener('resize', scheduleScan, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', scheduleScan);
      window.removeEventListener('resize', scheduleScan);
    };
  }, [pathname]);

  return null;
}
