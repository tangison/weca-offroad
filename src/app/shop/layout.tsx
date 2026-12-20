import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BreadcrumbStructuredData, ProductCatalogStructuredData } from '@/components/ui/structured-data';
import { FLAGSHIP_PRODUCTS } from '@/lib/shop-catalog';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Flagship 4x4 Shop | POA Quotes Namibia',
  description:
    'Curated flagship 4x4 & overlanding gear in Swakopmund, Walvis Bay & Windhoek. EcoFlow power, drawers, bumpers & recovery gear. All prices POA.',
  openGraph: {
    title: 'Flagship 4x4 Shop | Weca Offroad Centre Namibia',
    description:
      'Outfit your rig for Namib, Kunene & Kalahari routes. Request instant POA quotes via WhatsApp or email from Swakopmund.',
    url: `${siteConfig.domain}/shop`,
    siteName: siteConfig.name,
    type: 'website',
    images: [{ url: `${siteConfig.domain}/og-image.png`, width: 1200, height: 630, alt: 'Weca Offroad Centre Shop' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flagship 4x4 Shop | Weca Offroad Centre Namibia',
    description:
      'Curated flagship 4x4 & overlanding hardware with instant POA quoting for Swakopmund, Walvis Bay, and Windhoek.',
    images: [`${siteConfig.domain}/og-image.png`],
  },
  alternates: {
    canonical: '/shop',
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Shop', url: '/shop' },
        ]}
      />
      <ProductCatalogStructuredData products={FLAGSHIP_PRODUCTS} />
      <Suspense fallback={null}>{children}</Suspense>
    </>
  );
}
