'use client';

import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { trackCtaClick } from '@/lib/analytics';

interface TrackedCtaLinkProps {
  href: string;
  location: string;
  label: string;
  locale: string;
  className?: string;
  children: ReactNode;
}

export function TrackedCtaLink({
  href,
  location,
  label,
  locale,
  className,
  children,
}: TrackedCtaLinkProps) {
  return (
    <Link
      href={href}
      onClick={() => trackCtaClick(location, label, locale)}
      className={className}
    >
      {children}
    </Link>
  );
}

