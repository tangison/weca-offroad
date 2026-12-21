import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BreadcrumbStructuredData, ProductCatalogStructuredData } from '@/components/ui/structured-data';
import { FLAGSHIP_PRODUCTS } from '@/lib/shop-catalog';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `4x4 Shop Namibia | ${FLAGSHIP_PRODUCTS.length} Stock Items (POA)`,
  description: `Browse ${FLAGSHIP_PRODUCTS.length} verified 4x4 & overlanding SKUs in Swakopmund: EcoFlow power, drawers, bumpers, recovery, hardware & comms. Instant POA quotes via WhatsApp or email.`,
  openGraph: {
    title: '4x4 Shop Namibia | Weca Offroad Centre',
    description: `Outfit your rig for Namib, Kunene & Kalahari routes with ${FLAGSHIP_PRODUCTS.length} verified Swakopmund stock items. Written POA quotes via WhatsApp or email.`,
    url: `${siteConfig.domain}/shop`,
    siteName: siteConfig.name,
    locale: siteConfig.seo.locale,
    type: 'website',
    images: [
      {
        url: `${siteConfig.domain}/og-image.png`,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Weca Offroad Centre — 4x4 Shop in Swakopmund, Namibia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '4x4 Shop Namibia | Weca Offroad Centre',
    description: `${FLAGSHIP_PRODUCTS.length} verified 4x4 & overlanding SKUs held in Swakopmund with instant POA quoting for Walvis Bay & Windhoek.`,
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
