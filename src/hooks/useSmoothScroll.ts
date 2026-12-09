import { useEffect } from 'react';
import Lenis from 'lenis';

const HEADER_HEIGHT_PROPERTY = '--site-header-height';

export function scrollToSection(id: string, block: ScrollLogicalPosition = 'start') {
  const target = document.getElementById(id);
  if (!target) return;

  const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
  if (!lenis) {
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block,
    });
    return;
  }

  const duration = 1.4;
  if (block === 'center') {
    const targetTop = window.scrollY + target.getBoundingClientRect().top;
    lenis.scrollTo(targetTop - (window.innerHeight - target.offsetHeight) / 2, { duration });
    return;
  }

  const headerHeight = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(HEADER_HEIGHT_PROPERTY),
  );
  lenis.scrollTo(target, { offset: -headerHeight, duration });
}

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement | HTMLButtonElement>(
        'a[href^="#"], button[data-scroll-to]'
      );
      if (!anchor) return;
      const targetId =
        anchor instanceof HTMLAnchorElement
          ? anchor.getAttribute('href')?.slice(1)
          : anchor.dataset.scrollTo;
      if (!targetId) return;
      const el = document.getElementById(targetId);
      if (!el) return;
      e.preventDefault();
      scrollToSection(targetId);
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
