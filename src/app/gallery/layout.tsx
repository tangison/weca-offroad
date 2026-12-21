import { Metadata } from 'next';
import { BreadcrumbStructuredData } from '@/components/ui/structured-data';

import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: '4x4 Installation Gallery',
  description:
    'Explore completed 4x4 builds and workshop installations in Swakopmund, Namibia: rooftop tents, suspension lifts, steel bumpers, canopies, and touring rigs.',
  openGraph: {
    title: '4x4 Installation Gallery | Weca Offroad Centre',
    description: 'Real workshop builds, rooftop tents, bumpers, and custom 4x4 installations in Namibia.',
    url: `${siteConfig.domain}/gallery`,
    siteName: siteConfig.name,
    locale: siteConfig.seo.locale,
    type: 'website',
    images: [{ url: `${siteConfig.domain}/og-image.png`, width: 1200, height: 630, alt: 'Weca Offroad Centre 4x4 Build Gallery' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '4x4 Installation Gallery | Weca Offroad Centre',
    description: 'Real workshop installations and custom 4x4 builds completed in Swakopmund, Namibia.',
    images: [`${siteConfig.domain}/og-image.png`],
  },
  alternates: {
    canonical: '/gallery',
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Gallery', url: '/gallery' },
        ]}
      />
      {children}
    </>
  );
}
