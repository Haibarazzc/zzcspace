'use client';

import { useEffect } from 'react';

export default function StudyFlowMotion() {
  useEffect(() => {
    const page = document.getElementById('studyflow-page');
    if (!page || !('IntersectionObserver' in window)) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reveals = page.querySelectorAll<HTMLElement>('[data-studyflow-reveal]');
    const frame = page.querySelector<HTMLElement>('[data-studyflow-reading-frame]');
    const steps = page.querySelectorAll<HTMLElement>('[data-studyflow-step]');
    let revealObserver: IntersectionObserver | undefined;
    let readingObserver: IntersectionObserver | undefined;

    function observe() {
      revealObserver?.disconnect();
      readingObserver?.disconnect();
      if (preference.matches) return;

      revealObserver = new IntersectionObserver((entries, observer) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute('data-studyflow-entered', '');
          observer.unobserve(target);
        }
      }, { threshold: .14 });
      for (const element of reveals) {
        if (!element.hasAttribute('data-studyflow-entered')) revealObserver.observe(element);
      }

      if (!frame) return;
      const margin = Math.round(window.innerHeight * .23);
      readingObserver = new IntersectionObserver((entries) => {
        const step = entries.filter(({ intersectionRatio }) => intersectionRatio >= .55)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        const active = step?.target.getAttribute('data-studyflow-step');
        if (active) frame.dataset.readingActive = active;
      }, { rootMargin: `-${margin}px 0px`, threshold: .55 });
      for (const step of steps) readingObserver.observe(step);
    }

    observe();
    preference.addEventListener('change', observe);
    return () => {
      revealObserver?.disconnect();
      readingObserver?.disconnect();
      preference.removeEventListener('change', observe);
    };
  }, []);

  return null;
}
