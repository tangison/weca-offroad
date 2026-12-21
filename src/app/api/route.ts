import { NextResponse } from "next/server";
import { services, galleryItems, brands } from "@/lib/data";
import { FLAGSHIP_PRODUCTS } from "@/lib/shop-catalog";

/**
 * GET /api
 *
 * Lightweight site manifest endpoint.
 *
 * Returns a small JSON payload describing the site without exposing
 * contact details or private stock costs.
 */
export async function GET() {
  return NextResponse.json(
    {
      site: "Weca Offroad Centre",
      locale: "en_NA",
      location: "Swakopmund, Namibia",
      catalogStatus: "live",
      counts: {
        flagshipProducts: FLAGSHIP_PRODUCTS.length,
        services: services.length,
        galleryItems: galleryItems.length,
        brands: brands.length,
      },
      lastUpdated: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    },
  );
}
