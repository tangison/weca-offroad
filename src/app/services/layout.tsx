import { Metadata } from 'next';
import {
  FAQPageStructuredData,
  ServiceListStructuredData,
  BreadcrumbStructuredData,
} from '@/components/ui/structured-data';
import { services, faqs } from '@/lib/data';

import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: '4x4 Fitment & Installation Services',
  description:
    'Professional 4x4 fitment in Swakopmund: suspension, bumpers, rooftop tents, canopies, dual-battery systems & recovery gear. Book via WhatsApp.',
  openGraph: {
    title: '4x4 Fitment & Installation Services | Weca Offroad Centre',
    description:
      'Expert 4x4 fitment in Swakopmund, Namibia: suspension, bumpers, rooftop tents, canopies, dual-battery systems, and recovery hardware.',
    url: `${siteConfig.domain}/services`,
    siteName: siteConfig.name,
    locale: siteConfig.seo.locale,
    type: 'website',
    images: [{ url: `${siteConfig.domain}/og-image.png`, width: 1200, height: 630, alt: 'Weca Offroad Centre 4x4 Fitment Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '4x4 Fitment & Installation Services | Weca Offroad Centre',
    description: 'Suspension, bumpers, rooftop tents, dual-battery wiring & canopies fitted in Swakopmund.',
    images: [`${siteConfig.domain}/og-image.png`],
  },
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
        ]}
      />
      <ServiceListStructuredData
        services={services.map((s) => ({
          name: s.name,
          description: s.description,
          url: '/services',
          priceFrom: s.startingPrice || undefined,
          category: '4x4 Fitment',
        }))}
      />
      <FAQPageStructuredData faqs={faqs} />
      {children}
    </>
  );
}
