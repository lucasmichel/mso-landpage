import type { ReactNode } from 'react';

type MsoLandpageAnchorProps = {
  href: `#${string}`;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function MsoLandpageAnchor({
  href,
  children,
  className,
  ariaLabel,
}: MsoLandpageAnchorProps) {
  return (
    <a href={href} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
