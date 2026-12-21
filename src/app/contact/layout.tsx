import { Metadata } from 'next';
import { BreadcrumbStructuredData, ContactPageStructuredData } from '@/components/ui/structured-data';

import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contact & Get a Quote in Namibia',
  description:
    'Contact Weca Offroad Centre in Swakopmund Industrial for 4x4 accessories, POA quotes, and workshop fitment bookings. Call or WhatsApp +264 85 269 1942.',
  openGraph: {
    title: 'Contact Weca Offroad Centre | Get a Quote Namibia',
    description: 'WhatsApp, email, or visit our Swakopmund Industrial 4x4 workshop for quotes and fitment.',
    url: `${siteConfig.domain}/contact`,
    siteName: siteConfig.name,
    locale: siteConfig.seo.locale,
    type: 'website',
    images: [{ url: `${siteConfig.domain}/og-image.png`, width: 1200, height: 630, alt: 'Contact Weca Offroad Centre Swakopmund' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Weca Offroad Centre | Namibia',
    description: 'Call or WhatsApp +264 85 269 1942 or visit Swakopmund Industrial for 4x4 quotes.',
    images: [`${siteConfig.domain}/og-image.png`],
  },
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Contact', url: '/contact' },
        ]}
      />
      <ContactPageStructuredData />
      {children}
    </>
  );
}
