import { Metadata } from 'next';
import { BreadcrumbStructuredData } from '@/components/ui/structured-data';

import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Customer Reviews & Testimonials',
  description:
    'Read verified Google reviews from Namibian 4x4 owners and overland travellers who trust Weca Offroad Centre in Swakopmund for gear and workshop fitment.',
  openGraph: {
    title: 'Customer Reviews | Weca Offroad Centre Namibia',
    description: 'Real reviews from satisfied 4x4 owners in Swakopmund, Walvis Bay, and across Namibia.',
    url: `${siteConfig.domain}/testimonials`,
    siteName: siteConfig.name,
    locale: siteConfig.seo.locale,
    type: 'website',
    images: [{ url: `${siteConfig.domain}/og-image.png`, width: 1200, height: 630, alt: 'Weca Offroad Centre Customer Reviews' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Customer Reviews | Weca Offroad Centre Namibia',
    description: 'Real Google reviews from 4x4 enthusiasts fitted in Swakopmund, Namibia.',
    images: [`${siteConfig.domain}/og-image.png`],
  },
  alternates: {
    canonical: '/testimonials',
  },
};

export default function TestimonialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Reviews', url: '/testimonials' },
        ]}
      />
      {children}
    </>
  );
}
