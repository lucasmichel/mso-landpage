'use client';

import type { MouseEvent, ReactNode } from 'react';

type MsoLandpageAnchorProps = {
  href: `#${string}`;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

function scrollToAnchor(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const link = event.currentTarget;
  const targetId = decodeURIComponent(link.hash.slice(1));
  const target = document.getElementById(targetId);
  if (!target) return;

  event.preventDefault();
  window.history.pushState(null, '', link.hash);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
}

export function MsoLandpageAnchor({
  href,
  children,
  className,
  ariaLabel,
}: MsoLandpageAnchorProps) {
  return (
    <a href={href} className={className} aria-label={ariaLabel} onClick={scrollToAnchor}>
      {children}
    </a>
  );
}
