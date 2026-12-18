'use client';

import { useEffect, useState } from 'react';

interface ProtectedEmailProps {
  user?: string;
  domain?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Renders a mailto link assembled client-side after hydration so static HTML
 * scrapers and email-harvesting bots cannot read raw `mailto:` addresses from
 * server-rendered pages.
 */
export function ProtectedEmail({
  user = 'info',
  domain = 'wecaoffroad.com',
  className,
  children,
}: ProtectedEmailProps) {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    setAddress(`${user}@${domain}`);
  }, [user, domain]);

  if (!address) {
    return (
      <span className={className} aria-label={`${user} at ${domain}`}>
        {children ?? `${user} [at] ${domain}`}
      </span>
    );
  }

  return (
    <a href={`mailto:${address}`} className={className}>
      {children ?? address}
    </a>
  );
}
