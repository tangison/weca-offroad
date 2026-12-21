import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Returns & Warranties',
  description: `Returns, exchanges, fitment guarantees, and manufacturer warranty policy for ${siteConfig.business.name}.`,
  robots: { index: false, follow: false },
  alternates: {
    canonical: '/legal/returns',
  },
};

const lastUpdated = '20 December 2026';

export default function ReturnsPolicyPage() {
  return (
    <article className="prose prose-invert max-w-none">
      <header className="mb-10 not-prose">
        <p className="text-xs font-accent uppercase tracking-wider text-[#E67E22] mb-2">
          Returns &amp; Warranties
        </p>
        <h1 className="font-heading text-4xl md:text-5xl text-[#F5F5F5] mb-2">
          Returns, Warranties &amp; Guarantees
        </h1>
        <p className="text-muted-foreground text-sm">Last updated: {lastUpdated}</p>
      </header>

      <div className="space-y-8 text-[#F5F5F5] font-body">
        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">1. Standard stock returns</h2>
          <p className="text-muted-foreground leading-relaxed">
            In-stock accessories purchased from {siteConfig.business.name} may be returned within <strong className="text-[#F5F5F5]">14 calendar days</strong> of invoice date for exchange, store credit, or refund, provided items are unused, unmounted, in resalable condition, and inside their original undamaged packaging with all mounting hardware and manuals intact. Proof of purchase (invoice number) is required.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">2. Non-returnable items</h2>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li><strong className="text-[#F5F5F5]">Special-order or custom-fabricated items</strong> sourced from South Africa or overseas at your request once the supplier order has been confirmed.</li>
            <li><strong className="text-[#F5F5F5]">Electrical &amp; electronic components</strong> (including DC-DC chargers, inverters, solar controllers, relays, switches, LED lights, and wireless remotes) once removed from sealed packaging or connected to a 12V/24V system.</li>
            <li><strong className="text-[#F5F5F5]">Fitted or modified hardware</strong> (including bumpers, roof racks, suspension kits, bonnet struts, and drawer systems) that show installation marks, drilling, or road wear.</li>
            <li>Items damaged by incorrect DIY installation, water ingress beyond the product&apos;s IP rating, overloading, or extreme misuse.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">3. Workshop fitment warranty</h2>
          <p className="text-muted-foreground leading-relaxed">
            All mechanical and electrical installation work performed by our technicians at {siteConfig.location.addressFull} carries a <strong className="text-[#F5F5F5]">6-month workmanship guarantee</strong> covering defects in our fitting, torquing, and wiring. Please inspect and re-torque suspension and bumper bolts after the first 500 km of gravel travel (free check available at our Swakopmund bay).
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">4. Manufacturer guarantees</h2>
          <p className="text-muted-foreground leading-relaxed mb-3">
            Manufacturer warranties (covering EcoFlow, Front Runner, Tentco, Runva, Airmax, Intervolt, Gobi-X, Rhinoman, and other supplied brands) are passed through directly on the manufacturer&apos;s published terms. Warranty assessment requires inspection of the item and may require shipping to the regional distributor in Windhoek or South Africa.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We will assist with submitting claims, serial number verification, and distributor coordination at no administration charge for products originally invoiced by {siteConfig.business.name}.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">5. Fitment check before return claims</h2>
          <p className="text-muted-foreground leading-relaxed">
            Vehicle model years, cab configurations, and aftermarket accessories vary significantly (especially Land Cruiser 79 pre-2024 vs 2024+, Ford Ranger T7/T8 vs T9, and Jeep JK vs JL/JT). Please confirm SKU compatibility by VIN or photo before dispatch to avoid return courier fees.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl text-[#F5F5F5] mb-3">6. How to start a return or warranty claim</h2>
          <p className="text-muted-foreground leading-relaxed">
            Send your invoice number, photos of the item/issue, and SKU to{' '}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-[#E67E22] hover:underline">
              {siteConfig.contact.email}
            </a>{' '}
            or WhatsApp{' '}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E67E22] hover:underline"
            >
              {siteConfig.contact.phone[0]}
            </a>
            . See also our <Link href="/legal/shipping" className="text-[#E67E22] hover:underline">Shipping &amp; Collection Policy</Link> and <Link href="/legal/terms" className="text-[#E67E22] hover:underline">Terms of Service</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
