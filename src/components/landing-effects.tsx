'use client';

import { useEffect } from 'react';

export function LandingEffects() {
  useEffect(() => {
    const shell = document.querySelector<HTMLElement>('.site-shell');
    const header = shell?.querySelector('header');
    if (!shell || !header) return;

    const sections = Array.from(shell.querySelectorAll<HTMLElement>('main section[id]')).reverse();
    const menuLinks = Array.from(header.querySelectorAll<HTMLAnchorElement>('nav a'));
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;

    const updateSection = () => {
      frame = 0;
      const readingLine = Math.max(window.innerHeight * 0.48, header.getBoundingClientRect().bottom);
      const active = sections.find((section) => section.getBoundingClientRect().top <= readingLine);
      const id = active?.id ?? 'inicio';
      if (shell.dataset.section === id) return;

      shell.dataset.section = id;
      for (const link of menuLinks) {
        if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSection);
    }

    const followPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !motion.matches) return;
      shell.style.setProperty('--pointer-x', `${event.clientX}px`);
      shell.style.setProperty('--pointer-y', `${event.clientY}px`);
      shell.dataset.pointer = 'visible';
    };

    const hidePointer = () => {
      delete shell.dataset.pointer;
    };

    updateSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    shell.addEventListener('pointermove', followPointer, { passive: true });
    shell.addEventListener('pointerleave', hidePointer);
    motion.addEventListener('change', hidePointer);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      shell.removeEventListener('pointermove', followPointer);
      shell.removeEventListener('pointerleave', hidePointer);
      motion.removeEventListener('change', hidePointer);
    };
  }, []);

  return null;
}
